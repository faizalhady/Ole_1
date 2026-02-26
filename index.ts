// index.ts (Root)
import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";

// Frontend - Bun bundles your React app from this HTML
import index from "./src/index.html";

// --- API Routes ---
import { authRoutes } from "./server/routes/auth";
import { userRoutes } from "./server/routes/user";

const app = new Elysia()
  .use(cors({ credentials: true, origin: true }))
  .onError(({ code, error }) => {
    // Standard console log for your CMD
    console.error(`--- CRITICAL ERROR [${code}] ---`);
    
    // Check if it's a standard error or a custom response
    if (error instanceof Error) {
       console.error(error.stack || error.message);
    } else {
       console.error(JSON.stringify(error));
    }

    return { 
      success: false, 
      message: error instanceof Error ? error.message : "Internal Server Error" 
    };
  })
  .use(authRoutes)
  .use(userRoutes);

// The Hybrid Server
Bun.serve({
  routes: {
    // API Requests -> Elysia handles
    "/api/*": (req) => app.fetch(req),

    // Everything else -> React SPA
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },

  port: 3002,
});

console.log(`Server running at http://localhost:3002`);

// Export type for Eden Treaty (type-safe API client)
export type App = typeof app;
