import { createFileRoute } from "@tanstack/react-router";
import { fail, ok } from "@/lib/http";
import { requireAdmin } from "@/lib/admin";

export const Route = createFileRoute("/api/admin/me")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const admin = await requireAdmin(request);
        if (!admin) return fail("Unauthorized", 401);
        return ok({
          id: admin.id,
          email: admin.email,
          fullName: admin.fullName,
          lastLoginAt: admin.lastLoginAt,
        });
      },
    },
  },
});
