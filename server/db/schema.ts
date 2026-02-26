// server/db/schema.ts
import { type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

// ============ USERS TABLE ============
export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // UUID
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["admin", "user", "guest"] }).default("user").notNull(),
  avatar: text("avatar"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ SESSIONS TABLE ============
export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(), // Session token
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ USER PREFERENCES TABLE ============
export const userPreferences = sqliteTable("user_preferences", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
  theme: text("theme", { enum: ["light", "dark", "system"] }).default("system"),
  language: text("language").default("en"),
  emailNotifications: integer("email_notifications", { mode: "boolean" }).default(true),
  pushNotifications: integer("push_notifications", { mode: "boolean" }).default(true),
});

// ============ MANUFACTURING DATA ============

// 1. Workcells (e.g., "ARISTA", "MSI")
export const workcells = sqliteTable("workcells", {
  id: text("id").primaryKey(), // 'arista', 'msi'
  name: text("name").notNull(),
  managerId: text("manager_id").references(() => users.id),
});

// 2. Products / SMH Database
export const products = sqliteTable("products", {
  id: text("id").primaryKey(), // UUID
  partNumber: text("part_number").notNull().unique(), // '12345-01'
  family: text("family"), // 'Router', 'Switch'
  standardSmh: real("standard_smh").notNull(), // The critical "SMH" value
  isActive: integer("is_active", { mode: "boolean" }).default(true),
});

// 3. ProD Packout Plan (Output Side)
export const productionPlans = sqliteTable("production_plans", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  workWeek: text("work_week").notNull(), // '2026-WW04'
  productId: text("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull(), // Expected units
  status: text("status", { enum: ["draft", "confirmed"] }).default("draft"),
});

// 4. DL Sizing Forecast (Input Side)
export const headcountPlans = sqliteTable("headcount_plans", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  workWeek: text("work_week").notNull(), // '2026-WW04'
  workcellId: text("workcell_id").notNull().references(() => workcells.id),
  headcount: integer("headcount").notNull(), // Planned DL
  shiftHours: real("shift_hours").default(8.0), // Usually 8 or 12
  workDays: integer("work_days").default(5),
});

// 5. Historical Efficiency (The "Adjuster" logic)
export const efficiencyHistory = sqliteTable("efficiency_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  workWeek: text("work_week").notNull(), // Previous weeks
  workcellId: text("workcell_id").notNull().references(() => workcells.id),
  actualOle: real("actual_ole"),
  theoreticalOle: real("theoretical_ole"),
  lblPercent: real("lbl_percent"), // Line Balance Loss
  downtimePercent: real("downtime_percent"),
});

// ============ TYPE EXPORTS ============
export type Product = InferSelectModel<typeof products>;
export type ProductionPlan = InferSelectModel<typeof productionPlans>;
export type HeadcountPlan = InferSelectModel<typeof headcountPlans>;

// ============ TYPES ============
export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;

export type Session = InferSelectModel<typeof sessions>;
export type NewSession = InferInsertModel<typeof sessions>;

export type UserPreferences = InferSelectModel<typeof userPreferences>;
export type NewUserPreferences = InferInsertModel<typeof userPreferences>;
