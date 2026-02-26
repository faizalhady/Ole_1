import { serve } from "bun";

// Frontend - single HTML entry point
import index from "./index.html";

// API route handlers
import { authRoutes } from "./api/auth";
import { userRoutes } from "./api/user";

// API request handler
function handleApi(req: Request): Response | Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;

  // Auth routes
  if (path === "/api/auth/login" && method === "POST") {
    return authRoutes.login(req);
  }
  if (path === "/api/auth/register" && method === "POST") {
    return authRoutes.register(req);
  }
  if (path === "/api/auth/logout" && method === "POST") {
    return authRoutes.logout(req);
  }
  if (path === "/api/auth/me" && method === "GET") {
    return authRoutes.me(req);
  }

  // User routes
  if (path === "/api/user/profile") {
    if (method === "GET") return userRoutes.getProfile(req);
    if (method === "PUT") return userRoutes.updateProfile(req);
  }
  if (path === "/api/user/preferences") {
    if (method === "GET") return userRoutes.getPreferences(req);
    if (method === "PUT") return userRoutes.updatePreferences(req);
  }

  // 404 for unknown API routes
  return Response.json(
    { success: false, error: { code: "NOT_FOUND", message: "API route not found" } },
    { status: 404 }
  );
}

// Start server
const server = serve({
  port: 3000,

  routes: {
    // API routes → handled by our functions
    "/api/*": handleApi,

    // Everything else → serve index.html (React SPA handles routing)
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at http://localhost:${server.port}`);
