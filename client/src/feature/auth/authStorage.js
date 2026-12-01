const TOKEN_KEY = "sandip-nav-auth-token";
const USER_KEY = "sandip-nav-auth-user";
const USERS_KEY = "sandip-nav-auth-users";
const DATA_KEY = "sandip-nav-auth-data";

const ADMIN_EMAIL = "admin@sandip.local";
const ADMIN_PASSWORD = "Admin@1234";

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function readList(key, fallback) {
  return safeJsonParse(localStorage.getItem(key), fallback);
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createSeedAdmin() {
  return {
    id: "admin-user",
    name: "Admin",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin",
    createdAt: new Date().toISOString(),
  };
}

export function ensureAuthSeed() {
  const users = readList(USERS_KEY, []);
  if (users.length > 0) return users;

  const seeded = [createSeedAdmin()];
  writeList(USERS_KEY, seeded);
  if (!localStorage.getItem(DATA_KEY)) {
    writeList(DATA_KEY, []);
  }
  return seeded;
}

export function getStoredUsers() {
  return ensureAuthSeed();
}

export function saveStoredUsers(users) {
  writeList(USERS_KEY, Array.isArray(users) ? users : []);
}

export function getStoredData() {
  return readList(DATA_KEY, []);
}

export function saveStoredData(data) {
  writeList(DATA_KEY, Array.isArray(data) ? data : []);
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthSession({ token, user }) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getAuthUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function makeLocalToken(user) {
  return `local-${user.id}-${Date.now()}`;
}
