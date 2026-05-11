import { createFileRoute } from "@tanstack/react-router";
import { adminLoginSchema } from "@/lib/schemas";
import { fail, ok, parseJson } from "@/lib/http";
import { prisma } from "@/lib/prisma";
import { createSessionToken, setSessionCookie, verifyPassword } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

export const Route = createFileRoute("/api/admin/login")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const limit = rateLimit("admin-login", { limit: 8, windowMs: 60_000 });
        if (!limit.allowed) {
          return fail("Too many attempts. Try again in a minute.", 429);
        }

        const body = await parseJson(request);
        const parsed = adminLoginSchema.safeParse(body);
        if (!parsed.success) {
          return fail("Invalid credentials", 400);
        }

        const admin = await prisma.adminUser.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
        });
        if (!admin || !admin.isActive || !verifyPassword(parsed.data.password, admin.passwordHash)) {
          return fail("Invalid credentials", 401);
        }

        await prisma.adminUser.update({
          where: { id: admin.id },
          data: { lastLoginAt: new Date() },
        });

        const token = createSessionToken({
          userId: admin.id,
          email: admin.email,
          exp: Date.now() + 24 * 60 * 60 * 1000,
        });

        const response = ok({
          id: admin.id,
          email: admin.email,
          fullName: admin.fullName,
        });
        response.headers.set("set-cookie", setSessionCookie(token));
        return response;
      },
    },
  },
});
