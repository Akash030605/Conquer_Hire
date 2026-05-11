import { createFileRoute } from "@tanstack/react-router";
import { adminPatchSchema } from "@/lib/schemas";
import { fail, ok, parseJson } from "@/lib/http";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

async function getEntity(type: string, id: string) {
  if (type === "lead") {
    return prisma.lead.findUnique({ where: { id } });
  }
  if (type === "application") {
    return prisma.application.findUnique({ where: { id } });
  }
  if (type === "newsletter") {
    return prisma.newsletterSubscriber.findUnique({ where: { id } });
  }
  return null;
}

async function patchEntity(type: string, id: string, status: "new" | "in_progress" | "closed" | "spam", adminNotes: string | null) {
  if (type === "lead") {
    return prisma.lead.update({ where: { id }, data: { status, adminNotes } });
  }
  if (type === "application") {
    return prisma.application.update({ where: { id }, data: { status, adminNotes } });
  }
  if (type === "newsletter") {
    return prisma.newsletterSubscriber.update({ where: { id }, data: { status, adminNotes } });
  }
  return null;
}

export const Route = createFileRoute("/api/admin/requests/$id")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const admin = await requireAdmin(request);
        if (!admin) return fail("Unauthorized", 401);
        const url = new URL(request.url);
        const type = url.searchParams.get("type");
        if (!type) return fail("Missing 'type' query param", 400);

        const data = await getEntity(type, params.id);
        if (!data) return fail("Request not found", 404);

        return ok({ type, data });
      },
      PATCH: async ({ request, params }) => {
        const admin = await requireAdmin(request);
        if (!admin) return fail("Unauthorized", 401);
        const url = new URL(request.url);
        const type = url.searchParams.get("type");
        if (!type) return fail("Missing 'type' query param", 400);

        const body = await parseJson(request);
        const parsed = adminPatchSchema.safeParse(body);
        if (!parsed.success) return fail("Invalid payload", 400, parsed.error.flatten());

        const updated = await patchEntity(
          type,
          params.id,
          parsed.data.status,
          parsed.data.adminNotes || null,
        );
        if (!updated) return fail("Request not found", 404);

        return ok({ type, data: updated });
      },
    },
  },
});
