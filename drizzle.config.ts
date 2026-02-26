// drizzle.config.ts
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./server/db/schema.ts",
  out: "./drizzle", // Migration files output directory
  dbCredentials: {
    url: "dashboard.sqlite",
  },
});