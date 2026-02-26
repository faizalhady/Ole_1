// src/lib/api.ts
import { treaty } from "@elysiajs/eden";
import type { App } from "../../index";

// Use full origin so cookies are sent and stored (same origin as the page)
const API_BASE =
  typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

export const api = treaty<App>(API_BASE, {
  fetch: { credentials: "include" },
});
