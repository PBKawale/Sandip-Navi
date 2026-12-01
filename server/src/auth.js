import crypto from "crypto";

const DEFAULT_ITERATIONS = 120_000;

function toBase64Url(input) {
  return Buffer.from(input).toString("base64url");
}

function fromBase64Url(input) {
  return Buffer.from(input, "base64url").toString("utf8");
}

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto
    .pbkdf2Sync(String(password), salt, DEFAULT_ITERATIONS, 32, "sha256")
    .toString("hex");

  return { salt, hash, iterations: DEFAULT_ITERATIONS };
}

export function verifyPassword(password, stored) {
  const salt = stored?.salt || stored?.passwordSalt;
  const hash = stored?.hash || stored?.passwordHash;
  const iterations = stored?.iterations || stored?.passwordIterations || DEFAULT_ITERATIONS;
  if (!salt || !hash) return false;

  const next = crypto
    .pbkdf2Sync(String(password), salt, iterations, 32, "sha256")
    .toString("hex");

  const a = Buffer.from(next, "hex");
  const b = Buffer.from(hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function signToken(payload, secret) {
  const body = toBase64Url(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  return `v1.${body}.${signature}`;
}

export function verifyToken(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return null;

  const [version, body, signature] = parts;
  const expected = crypto.createHmac("sha256", secret).update(body).digest("base64url");
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (actualBuffer.length !== expectedBuffer.length) return null;
  if (!crypto.timingSafeEqual(actualBuffer, expectedBuffer)) return null;

  try {
    const payload = JSON.parse(fromBase64Url(body));
    if (payload.exp && Date.now() > payload.exp) return null;
    return { version, ...payload };
  } catch {
    return null;
  }
}
