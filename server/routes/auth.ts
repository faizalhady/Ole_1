// server/routes/auth.ts
import { eq } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { db } from "../db";
import { sessions, userPreferences, users } from "../db/schema";

// 🔥 BYPASS MODE - Set to true to skip all checks
const BYPASS_AUTH = false;

// Simple password hashing (use bcrypt in production)
const hashPassword = async (password: string): Promise<string> => {
  return await Bun.password.hash(password);
};

const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return await Bun.password.verify(password, hash);
};

// Generate session token
const generateSessionToken = (): string => {
  return crypto.randomUUID();
};

// Session duration: 7 days
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

// 🔥 Mock user for bypass mode
const MOCK_USER = {
  id: "mock-user-id",
  email: "test@example.com",
  name: "Test User",
  role: "user",
  avatar: null,
};

export const authRoutes = new Elysia({ prefix: "/api/auth" })

  // ============ REGISTER ============
  .post("/register", async ({ body, set, cookie: { session } }) => {
    // 🔥 BYPASS: Always succeed
    if (BYPASS_AUTH) {
      const sessionToken = generateSessionToken();
      session.set({
        value: sessionToken,
        httpOnly: true,
        path: "/",
        maxAge: SESSION_DURATION / 1000,
        sameSite: "lax",
      });

      return {
        success: true,
        user: MOCK_USER,
      };
    }

    const { email, password, name } = body;

    try {
      // Check if user exists
      const existingUser = await db.query.users.findFirst({
        where: eq(users.email, email),
      });

      if (existingUser) {
        set.status = 409;
        return { success: false, error: "Email already registered" };
      }

      // Create user
      const userId = crypto.randomUUID();
      const passwordHash = await hashPassword(password);

      await db.insert(users).values({
        id: userId,
        email,
        name,
        passwordHash,
        role: "user",
      });

      // Create default preferences
      await db.insert(userPreferences).values({
        userId,
      });

      // Create session
      const sessionToken = generateSessionToken();
      const expiresAt = new Date(Date.now() + SESSION_DURATION);

      await db.insert(sessions).values({
        id: sessionToken,
        userId,
        expiresAt,
      });

      // Set cookie
      session.set({
        value: sessionToken,
        httpOnly: true,
        path: "/",
        maxAge: SESSION_DURATION / 1000,
        sameSite: "lax",
      });

      return {
        success: true,
        user: { id: userId, email, name, role: "user" },
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes("no such table") || message.includes("SQLITE_ERROR")) {
        set.status = 503;
        return {
          success: false,
          error: "Database not set up. Run: bun run db:push",
        };
      }
      set.status = 500;
      return { success: false, error: "Registration failed" };
    }
  }, {
    body: t.Object({
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 6 }),
      name: t.String({ minLength: 1 }),
    }),
  })

  // ============ LOGIN ============
  .post("/login", async ({ body, set, cookie: { session } }) => {
    // 🔥 BYPASS: Always succeed with any credentials
    if (BYPASS_AUTH) {
      const sessionToken = generateSessionToken();
      session.set({
        value: sessionToken,
        httpOnly: true,
        path: "/",
        maxAge: SESSION_DURATION / 1000,
        sameSite: "lax",
      });

      return {
        success: true,
        user: MOCK_USER,
      };
    }

    const { email, password } = body;

    // Find user
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
      set.status = 401;
      return { success: false, error: "Invalid email or password" };
    }

    // Verify password
    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      set.status = 401;
      return { success: false, error: "Invalid email or password" };
    }

    // Create session
    const sessionToken = generateSessionToken();
    const expiresAt = new Date(Date.now() + SESSION_DURATION);

    await db.insert(sessions).values({
      id: sessionToken,
      userId: user.id,
      expiresAt,
    });

    // Set cookie
    session.set({
      value: sessionToken,
      httpOnly: true,
      path: "/",
      maxAge: SESSION_DURATION / 1000,
      sameSite: "lax",
    });

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    };
  }, {
    body: t.Object({
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 1 }),
    }),
  })

  // ============ LOGOUT ============
  .post("/logout", async ({ cookie: { session } }) => {
    const sessionToken = session.value;

    if (sessionToken) {
      // Delete session from DB
      if (!BYPASS_AUTH) {
        await db.delete(sessions).where(eq(sessions.id, sessionToken));
      }

      // Clear cookie
      session.remove();
    }

    return { success: true };
  })

  // ============ GET CURRENT USER ============
  .get("/me", async ({ cookie: { session }, set }) => {
    // 🔥 BYPASS: Always return mock user if session cookie exists
    if (BYPASS_AUTH && session.value) {
      return {
        success: true,
        user: MOCK_USER,
      };
    }

    const sessionToken = session.value;

    if (!sessionToken) {
      set.status = 401;
      return { success: false, error: "Not authenticated" };
    }

    // Find session
    const sessionData = await db.query.sessions.findFirst({
      where: eq(sessions.id, sessionToken),
    });

    if (!sessionData || sessionData.expiresAt < new Date()) {
      // Session expired or not found
      session.remove();
      set.status = 401;
      return { success: false, error: "Session expired" };
    }

    // Find user
    const user = await db.query.users.findFirst({
      where: eq(users.id, sessionData.userId),
    });

    if (!user) {
      set.status = 404;
      return { success: false, error: "User not found" };
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    };
  });