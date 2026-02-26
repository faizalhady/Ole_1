// server/routes/user.ts
import { eq } from "drizzle-orm";
import { Elysia, t } from "elysia";
import { db } from "../db";
import { users, sessions, userPreferences } from "../db/schema";

// Middleware to check auth
const getAuthUser = async (sessionToken: string | undefined) => {
  if (!sessionToken) return null;

  const session = await db.query.sessions.findFirst({
    where: eq(sessions.id, sessionToken),
  });

  if (!session || session.expiresAt < new Date()) return null;

  const user = await db.query.users.findFirst({
    where: eq(users.id, session.userId),
  });

  return user;
};

export const userRoutes = new Elysia({ prefix: "/api/user" })

  // ============ GET PROFILE ============
  .get("/profile", async ({ cookie: { session }, set }) => {
    const user = await getAuthUser(session.value);

    if (!user) {
      set.status = 401;
      return { success: false, error: "Not authenticated" };
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt,
      },
    };
  })

  // ============ UPDATE PROFILE ============
  .put("/profile", async ({ body, cookie: { session }, set }) => {
    const user = await getAuthUser(session.value);

    if (!user) {
      set.status = 401;
      return { success: false, error: "Not authenticated" };
    }

    const { name, avatar } = body;

    const updated = await db
      .update(users)
      .set({
        name: name ?? user.name,
        avatar: avatar ?? user.avatar,
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id))
      .returning();

    return {
      success: true,
      user: {
        id: updated[0]!.id,
        email: updated[0]!.email,
        name: updated[0]!.name,
        role: updated[0]!.role,
        avatar: updated[0]!.avatar,
      },
    };
  }, {
    body: t.Object({
      name: t.Optional(t.String({ minLength: 1 })),
      avatar: t.Optional(t.String()),
    }),
  })

  // ============ GET PREFERENCES ============
  .get("/preferences", async ({ cookie: { session }, set }) => {
    const user = await getAuthUser(session.value);

    if (!user) {
      set.status = 401;
      return { success: false, error: "Not authenticated" };
    }

    let prefs = await db.query.userPreferences.findFirst({
      where: eq(userPreferences.userId, user.id),
    });

    // Create default preferences if not exists
    if (!prefs) {
      const inserted = await db
        .insert(userPreferences)
        .values({ userId: user.id })
        .returning();
      prefs = inserted[0];
    }

    return {
      success: true,
      preferences: {
        theme: prefs!.theme,
        language: prefs!.language,
        emailNotifications: prefs!.emailNotifications,
        pushNotifications: prefs!.pushNotifications,
      },
    };
  })

  // ============ UPDATE PREFERENCES ============
  .put("/preferences", async ({ body, cookie: { session }, set }) => {
    const user = await getAuthUser(session.value);

    if (!user) {
      set.status = 401;
      return { success: false, error: "Not authenticated" };
    }

    const { theme, language, emailNotifications, pushNotifications } = body;

    // Upsert preferences
    const existing = await db.query.userPreferences.findFirst({
      where: eq(userPreferences.userId, user.id),
    });

    let prefs;
    if (existing) {
      const updated = await db
        .update(userPreferences)
        .set({
          theme: theme ?? existing.theme,
          language: language ?? existing.language,
          emailNotifications: emailNotifications ?? existing.emailNotifications,
          pushNotifications: pushNotifications ?? existing.pushNotifications,
        })
        .where(eq(userPreferences.userId, user.id))
        .returning();
      prefs = updated[0];
    } else {
      const inserted = await db
        .insert(userPreferences)
        .values({
          userId: user.id,
          theme,
          language,
          emailNotifications,
          pushNotifications,
        })
        .returning();
      prefs = inserted[0];
    }

    return {
      success: true,
      preferences: {
        theme: prefs!.theme,
        language: prefs!.language,
        emailNotifications: prefs!.emailNotifications,
        pushNotifications: prefs!.pushNotifications,
      },
    };
  }, {
    body: t.Object({
      theme: t.Optional(t.Union([t.Literal("light"), t.Literal("dark"), t.Literal("system")])),
      language: t.Optional(t.String()),
      emailNotifications: t.Optional(t.Boolean()),
      pushNotifications: t.Optional(t.Boolean()),
    }),
  });
