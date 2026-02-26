// server/db/migrate.ts
import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import path from "path";

const dbPath = path.join(process.cwd(), "dashboard.sqlite");
const sqlite = new Database(dbPath);
const db = drizzle(sqlite);

console.log("⏳ Running migrations...");

migrate(db, { migrationsFolder: "./drizzle" });

console.log("✅ Migrations complete!");

sqlite.close();