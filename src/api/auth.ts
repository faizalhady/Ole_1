import { loginSchema, registerSchema } from "../lib/schemas";

// Mock user database
const users = new Map<string, { id: string; email: string; name: string; password: string; role: string }>();

// Mock session store (in production, use Redis or DB)
const sessions = new Map<string, { userId: string; expiresAt: number }>();

export const authRoutes = {
  async login(req: Request): Promise<Response> {
    try {
      const body = await req.json();
      
      // Validate input
      const result = loginSchema.safeParse(body);
      if (!result.success) {
        return Response.json(
          { success: false, error: { code: "VALIDATION_ERROR", message: result.error.errors[0]?.message } },
          { status: 400 }
        );
      }

      const { email, password } = result.data;

      // Find user (mock - in production, query DB)
      const user = Array.from(users.values()).find((u) => u.email === email);
      
      // For demo: auto-create user if not exists
      if (!user) {
        const newUser = {
          id: crypto.randomUUID(),
          email,
          name: email.split("@")[0] ?? "User",
          password, // In production: hash this!
          role: "user",
        };
        users.set(newUser.id, newUser);
        
        // Create session
        const sessionId = crypto.randomUUID();
        const session = { userId: newUser.id, expiresAt: Date.now() + 24 * 60 * 60 * 1000 };
        sessions.set(sessionId, session);

        return Response.json(
          {
            success: true,
            data: {
              user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
              token: sessionId,
            },
          },
          {
            headers: {
              "Set-Cookie": `session=${sessionId}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax`,
            },
          }
        );
      }

      // Check password (mock - in production, use bcrypt)
      if (user.password !== password) {
        return Response.json(
          { success: false, error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" } },
          { status: 401 }
        );
      }

      // Create session
      const sessionId = crypto.randomUUID();
      const session = { userId: user.id, expiresAt: Date.now() + 24 * 60 * 60 * 1000 };
      sessions.set(sessionId, session);

      return Response.json(
        {
          success: true,
          data: {
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
            token: sessionId,
          },
        },
        {
          headers: {
            "Set-Cookie": `session=${sessionId}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax`,
          },
        }
      );
    } catch (error) {
      return Response.json(
        { success: false, error: { code: "SERVER_ERROR", message: "Something went wrong" } },
        { status: 500 }
      );
    }
  },

  async register(req: Request): Promise<Response> {
    try {
      const body = await req.json();
      
      // Validate input
      const result = registerSchema.safeParse(body);
      if (!result.success) {
        return Response.json(
          { success: false, error: { code: "VALIDATION_ERROR", message: result.error.errors[0]?.message } },
          { status: 400 }
        );
      }

      const { email, password, name } = result.data;

      // Check if user exists
      const existingUser = Array.from(users.values()).find((u) => u.email === email);
      if (existingUser) {
        return Response.json(
          { success: false, error: { code: "USER_EXISTS", message: "Email already registered" } },
          { status: 409 }
        );
      }

      // Create user
      const newUser = {
        id: crypto.randomUUID(),
        email,
        name,
        password, // In production: hash this!
        role: "user",
      };
      users.set(newUser.id, newUser);

      // Create session
      const sessionId = crypto.randomUUID();
      const session = { userId: newUser.id, expiresAt: Date.now() + 24 * 60 * 60 * 1000 };
      sessions.set(sessionId, session);

      return Response.json(
        {
          success: true,
          data: {
            user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
            token: sessionId,
          },
        },
        {
          status: 201,
          headers: {
            "Set-Cookie": `session=${sessionId}; HttpOnly; Path=/; Max-Age=86400; SameSite=Lax`,
          },
        }
      );
    } catch (error) {
      return Response.json(
        { success: false, error: { code: "SERVER_ERROR", message: "Something went wrong" } },
        { status: 500 }
      );
    }
  },

  async logout(req: Request): Promise<Response> {
    const cookie = req.headers.get("Cookie");
    const sessionId = cookie?.match(/session=([^;]+)/)?.[1];
    
    if (sessionId) {
      sessions.delete(sessionId);
    }

    return Response.json(
      { success: true },
      {
        headers: {
          "Set-Cookie": `session=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`,
        },
      }
    );
  },

  async me(req: Request): Promise<Response> {
    const cookie = req.headers.get("Cookie");
    const sessionId = cookie?.match(/session=([^;]+)/)?.[1];
    
    if (!sessionId) {
      return Response.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Not authenticated" } },
        { status: 401 }
      );
    }

    const session = sessions.get(sessionId);
    if (!session || session.expiresAt < Date.now()) {
      sessions.delete(sessionId!);
      return Response.json(
        { success: false, error: { code: "SESSION_EXPIRED", message: "Session expired" } },
        { status: 401 }
      );
    }

    const user = users.get(session.userId);
    if (!user) {
      return Response.json(
        { success: false, error: { code: "USER_NOT_FOUND", message: "User not found" } },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  },
};

// Helper to get session from request (export for use in other routes)
export function getSession(req: Request): { userId: string } | null {
  const cookie = req.headers.get("Cookie");
  const sessionId = cookie?.match(/session=([^;]+)/)?.[1];
  
  if (!sessionId) return null;
  
  const session = sessions.get(sessionId);
  if (!session || session.expiresAt < Date.now()) {
    return null;
  }
  
  return { userId: session.userId };
}

export function getUser(userId: string) {
  return users.get(userId);
}
