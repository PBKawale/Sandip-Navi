import { mkdir, readFile, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DATA_DIR = join(__dirname, "..", "data");
const DB_PATH = join(DATA_DIR, "db.json");

const emptyDb = () => ({ users: [], data: [] });

export async function ensureDb() {
  await mkdir(DATA_DIR, { recursive: true });

  try {
    await readFile(DB_PATH, "utf8");
  } catch {
    await writeFile(DB_PATH, JSON.stringify(emptyDb(), null, 2));
  }
}

export async function readDb() {
  await ensureDb();

  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      data: Array.isArray(parsed.data) ? parsed.data : [],
    };
  } catch {
    const db = emptyDb();
    await writeFile(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }
}

export async function writeDb(db) {
  await ensureDb();
  const nextDb = {
    users: Array.isArray(db.users) ? db.users : [],
    data: Array.isArray(db.data) ? db.data : [],
  };

  await writeFile(DB_PATH, JSON.stringify(nextDb, null, 2));
  return nextDb;
}

export { DB_PATH };
