import { getSession, getUser } from "./auth";
import { updateProfileSchema, userPreferencesSchema } from "../lib/schemas";

// Mock preferences store
const userPreferences = new Map<string, { theme: string; language: string; notifications: object }>();

export const userRoutes = {
  async getProfile(req: Request): Promise<Response> {
    const session = getSession(req);
    if (!session) {
      return Response.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Not authenticated" } },
        { status: 401 }
      );
    }

    const user = getUser(session.userId);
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

  async updateProfile(req: Request): Promise<Response> {
    const session = getSession(req);
    if (!session) {
      return Response.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Not authenticated" } },
        { status: 401 }
      );
    }

    try {
      const body = await req.json();
      const result = updateProfileSchema.safeParse(body);
      
      if (!result.success) {
        return Response.json(
          { success: false, error: { code: "VALIDATION_ERROR", message: result.error.errors[0]?.message } },
          { status: 400 }
        );
      }

      const user = getUser(session.userId);
      if (!user) {
        return Response.json(
          { success: false, error: { code: "USER_NOT_FOUND", message: "User not found" } },
          { status: 404 }
        );
      }

      // Update user (mock)
      if (result.data.name) user.name = result.data.name;
      if (result.data.email) user.email = result.data.email;

      return Response.json({
        success: true,
        data: { id: user.id, email: user.email, name: user.name, role: user.role },
      });
    } catch (error) {
      return Response.json(
        { success: false, error: { code: "SERVER_ERROR", message: "Something went wrong" } },
        { status: 500 }
      );
    }
  },

  async getPreferences(req: Request): Promise<Response> {
    const session = getSession(req);
    if (!session) {
      return Response.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Not authenticated" } },
        { status: 401 }
      );
    }

    const prefs = userPreferences.get(session.userId) ?? {
      theme: "system",
      language: "en",
      notifications: { email: true, push: true, sms: false },
    };

    return Response.json({ success: true, data: prefs });
  },

  async updatePreferences(req: Request): Promise<Response> {
    const session = getSession(req);
    if (!session) {
      return Response.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "Not authenticated" } },
        { status: 401 }
      );
    }

    try {
      const body = await req.json();
      const result = userPreferencesSchema.safeParse(body);
      
      if (!result.success) {
        return Response.json(
          { success: false, error: { code: "VALIDATION_ERROR", message: result.error.errors[0]?.message } },
          { status: 400 }
        );
      }

      userPreferences.set(session.userId, result.data);

      return Response.json({ success: true, data: result.data });
    } catch (error) {
      return Response.json(
        { success: false, error: { code: "SERVER_ERROR", message: "Something went wrong" } },
        { status: 500 }
      );
    }
  },
};
