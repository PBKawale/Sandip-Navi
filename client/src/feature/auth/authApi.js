import {
  ensureAuthSeed,
  getAuthUser,
  getStoredData,
  getStoredUsers,
  makeLocalToken,
  saveStoredData,
  saveStoredUsers,
  setAuthSession,
} from "./authStorage.js";

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function createUserRecord({ name, email, password, role = "user" }) {
  return {
    id: crypto.randomUUID(),
    name: String(name || "").trim(),
    email: normalizeEmail(email),
    password: String(password || ""),
    role,
    createdAt: new Date().toISOString(),
  };
}

function requireFields(fields) {
  for (const [name, value] of Object.entries(fields)) {
    if (!String(value || "").trim()) {
      throw new Error(`${name} is required`);
    }
  }
}

function verifyPassword(user, password) {
  return String(user?.password || "") === String(password || "");
}

export function registerUser(payload) {
  ensureAuthSeed();
  requireFields({ name: payload.name, email: payload.email, password: payload.password });

  if (String(payload.password || "").length < 6) {
    throw new Error("password must be at least 6 characters");
  }

  const users = getStoredUsers();
  const email = normalizeEmail(payload.email);
  if (users.some((entry) => normalizeEmail(entry.email) === email)) {
    throw new Error("email already exists");
  }

  const user = createUserRecord(payload);
  const nextUsers = [...users, user];
  saveStoredUsers(nextUsers);

  const token = makeLocalToken(user);
  setAuthSession({ token, user });

  return Promise.resolve({
    message: "registered",
    token,
    user: { ...user },
  });
}

export function loginUser(payload) {
  ensureAuthSeed();
  requireFields({ email: payload.email, password: payload.password });

  const users = getStoredUsers();
  const email = normalizeEmail(payload.email);
  const user = users.find((entry) => normalizeEmail(entry.email) === email);
  if (!user || !verifyPassword(user, payload.password)) {
    throw new Error("invalid email or password");
  }

  const token = makeLocalToken(user);
  setAuthSession({ token, user });

  return Promise.resolve({
    message: "logged in",
    token,
    user: { ...user },
  });
}

export function fetchCurrentUser() {
  const user = getAuthUser();
  if (!user) throw new Error("unauthorized");
  return Promise.resolve({ user });
}

export function fetchMyData() {
  const user = getAuthUser();
  if (!user) throw new Error("unauthorized");

  const data = getStoredData().filter((entry) => entry.userId === user.id);
  return Promise.resolve({ data });
}

export function createMyData(_token, payload) {
  const user = getAuthUser();
  if (!user) throw new Error("unauthorized");

  const title = String(payload?.title || "").trim();
  if (!title) throw new Error("title is required");

  const data = getStoredData();
  const record = {
    id: crypto.randomUUID(),
    userId: user.id,
    title,
    content: payload?.content ?? payload?.payload ?? null,
    createdAt: new Date().toISOString(),
  };

  saveStoredData([...data, record]);
  return Promise.resolve({ message: "data saved", data: record });
}

export function fetchAdminUsers() {
  const user = getAuthUser();
  if (!user) throw new Error("unauthorized");
  if (user.role !== "admin") throw new Error("admin access required");

  return Promise.resolve({ users: getStoredUsers().map((entry) => ({ ...entry })) });
}

export function fetchAdminData() {
  const user = getAuthUser();
  if (!user) throw new Error("unauthorized");
  if (user.role !== "admin") throw new Error("admin access required");

  const users = getStoredUsers();
  const data = getStoredData().map((entry) => ({
    ...entry,
    user: users.find((item) => item.id === entry.userId) || null,
  }));

  return Promise.resolve({ data });
}
