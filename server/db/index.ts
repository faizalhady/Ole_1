import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import path from "path";
import * as schema from "./schema";

const isCompiled = process.env.BUN_BINARY_TARGET; // Check if running as EXE
const dbFolder = isCompiled 
    ? path.dirname(process.execPath) 
    : process.cwd();

const dbPath = path.join(dbFolder, "dashboard.sqlite");

console.log(`🗄️ Connecting to DB at: ${dbPath}`);

const sqlite = new Database(dbPath);
export const db = drizzle(sqlite, { schema });