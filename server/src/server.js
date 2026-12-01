import http from "http";
import crypto from "crypto";
import { ensureDb, readDb, writeDb } from "./storage.js";
import { hashPassword, normalizeEmail, signToken, verifyPassword, verifyToken } from "./auth.js";

const PORT = Number(process.env.PORT || 3001);
const JWT_SECRET = process.env.JWT_SECRET || "sandip-nav-dev-secret";
const ADMIN_EMAIL = normalizeEmail(process.env.ADMIN_EMAIL || "admin@sandip.local");
const ADMIN_PASSWORD = String(process.env.ADMIN_PASSWORD || "Admin@1234");
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

function uuid() {
  return crypto.randomUUID();
}

function nowIso() {
  return new Date().toISOString();
}

function safeUser(user) {
  if (!user) return null;
  const { passwordHash, passwordSalt, passwordIterations, ...rest } = user;
  return rest;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Access-Control-Allow-Origin": CORS_ORIGIN,
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(body);
}

function sendError(res, statusCode, message, extra = {}) {
  sendJson(res, statusCode, { error: message, ...extra });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";

    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("Body too large"));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });

    req.on("error", reject);
  });
}

function getBearerToken(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme?.toLowerCase() !== "bearer" || !token) return null;
  return token;
}

async function authUser(req) {
  const token = getBearerToken(req);
  if (!token) return null;

  const payload = verifyToken(token, JWT_SECRET);
  if (!payload?.sub) return null;

  const db = await readDb();
  const user = db.users.find((entry) => entry.id === payload.sub);
  if (!user) return null;
  return user;
}

function seedAdminIfMissing(db) {
  const adminExists = db.users.some((user) => user.role === "admin");
  if (adminExists) return db;

  const password = hashPassword(ADMIN_PASSWORD);
  const adminUser = {
    id: uuid(),
    name: "Admin",
    email: ADMIN_EMAIL,
    role: "admin",
    createdAt: nowIso(),
    passwordHash: password.hash,
    passwordSalt: password.salt,
    passwordIterations: password.iterations,
  };

  return {
    users: [adminUser, ...db.users],
    data: db.data,
  };
}

async function bootstrap() {
  await ensureDb();
  const db = seedAdminIfMissing(await readDb());
  if (db.users.length > 0) {
    await writeDb(db);
  }
}

async function handleRegister(req, res) {
  const body = await readBody(req);
  const name = String(body.name || "").trim();
  const email = normalizeEmail(body.email);
  const password = String(body.password || "");

  if (!name || !email || !password) {
    return sendError(res, 400, "name, email, and password are required");
  }

  if (password.length < 6) {
    return sendError(res, 400, "password must be at least 6 characters");
  }

  const db = await readDb();
  if (db.users.some((user) => normalizeEmail(user.email) === email)) {
    return sendError(res, 409, "email already exists");
  }

  const passwordData = hashPassword(password);
  const user = {
    id: uuid(),
    name,
    email,
    role: "user",
    createdAt: nowIso(),
    passwordHash: passwordData.hash,
    passwordSalt: passwordData.salt,
    passwordIterations: passwordData.iterations,
  };

  db.users.push(user);
  await writeDb(db);

  const token = signToken(
    {
      sub: user.id,
      role: user.role,
      email: user.email,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    },
    JWT_SECRET,
  );

  return sendJson(res, 201, {
    message: "registered",
    token,
    user: safeUser(user),
  });
}

async function handleLogin(req, res) {
  const body = await readBody(req);
  const email = normalizeEmail(body.email);
  const password = String(body.password || "");

  if (!email || !password) {
    return sendError(res, 400, "email and password are required");
  }

  const db = await readDb();
  const user = db.users.find((entry) => normalizeEmail(entry.email) === email);
  if (!user || !verifyPassword(password, user)) {
    return sendError(res, 401, "invalid email or password");
  }

  const token = signToken(
    {
      sub: user.id,
      role: user.role,
      email: user.email,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    },
    JWT_SECRET,
  );

  return sendJson(res, 200, {
    message: "logged in",
    token,
    user: safeUser(user),
  });
}

async function handleMe(req, res) {
  const user = await authUser(req);
  if (!user) return sendError(res, 401, "unauthorized");
  return sendJson(res, 200, { user: safeUser(user) });
}

async function handleCreateData(req, res) {
  const user = await authUser(req);
  if (!user) return sendError(res, 401, "unauthorized");

  const body = await readBody(req);
  const title = String(body.title || "").trim();
  const content = body.content ?? body.payload ?? null;

  if (!title) {
    return sendError(res, 400, "title is required");
  }

  const db = await readDb();
  const record = {
    id: uuid(),
    userId: user.id,
    title,
    content,
    createdAt: nowIso(),
  };

  db.data.push(record);
  await writeDb(db);

  return sendJson(res, 201, { message: "data saved", data: record });
}

async function handleListData(req, res) {
  const user = await authUser(req);
  if (!user) return sendError(res, 401, "unauthorized");

  const db = await readDb();
  const records =
    user.role === "admin"
      ? db.data.map((record) => ({
          ...record,
          user: safeUser(db.users.find((entry) => entry.id === record.userId)) || null,
        }))
      : db.data.filter((record) => record.userId === user.id);

  return sendJson(res, 200, { data: records });
}

async function handleAdminUsers(req, res) {
  const user = await authUser(req);
  if (!user) return sendError(res, 401, "unauthorized");
  if (user.role !== "admin") return sendError(res, 403, "admin access required");

  const db = await readDb();
  return sendJson(res, 200, {
    users: db.users.map(safeUser),
  });
}

async function handleAdminData(req, res) {
  const user = await authUser(req);
  if (!user) return sendError(res, 401, "unauthorized");
  if (user.role !== "admin") return sendError(res, 403, "admin access required");

  const db = await readDb();
  return sendJson(res, 200, {
    data: db.data.map((record) => ({
      ...record,
      user: safeUser(db.users.find((entry) => entry.id === record.userId)) || null,
    })),
  });
}

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    return sendError(res, 400, "bad request");
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": CORS_ORIGIN,
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    });
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      return sendJson(res, 200, { ok: true, service: "sandip-nav-server" });
    }

    if (req.method === "POST" && url.pathname === "/api/auth/register") {
      return await handleRegister(req, res);
    }

    if (req.method === "POST" && url.pathname === "/api/auth/login") {
      return await handleLogin(req, res);
    }

    if (req.method === "GET" && url.pathname === "/api/auth/me") {
      return await handleMe(req, res);
    }

    if (req.method === "GET" && url.pathname === "/api/data") {
      return await handleListData(req, res);
    }

    if (req.method === "POST" && url.pathname === "/api/data") {
      return await handleCreateData(req, res);
    }

    if (req.method === "GET" && url.pathname === "/api/admin/users") {
      return await handleAdminUsers(req, res);
    }

    if (req.method === "GET" && url.pathname === "/api/admin/data") {
      return await handleAdminData(req, res);
    }

    return sendError(res, 404, "route not found");
  } catch (error) {
    const message = error instanceof Error ? error.message : "internal server error";
    return sendError(res, 500, message);
  }
});

await bootstrap();

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin login: ${ADMIN_EMAIL}`);
});
