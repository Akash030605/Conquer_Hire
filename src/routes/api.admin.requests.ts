import { createFileRoute } from "@tanstack/react-router";
import { adminListQuerySchema } from "@/lib/schemas";
import { fail, ok } from "@/lib/http";
import { normalizeRequestItems, requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

function matchesSearch(texts: Array<string | null | undefined>, search: string): boolean {
  if (!search) return true;
  const normalized = search.toLowerCase();
  return texts.some((text) => (text ?? "").toLowerCase().includes(normalized));
}

export const Route = createFileRoute("/api/admin/requests")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const admin = await requireAdmin(request);
        if (!admin) return fail("Unauthorized", 401);

        const url = new URL(request.url);
        const parsed = adminListQuerySchema.safeParse({
          type: url.searchParams.get("type") ?? undefined,
          status: url.searchParams.get("status") ?? undefined,
          search: url.searchParams.get("search") ?? undefined,
          page: url.searchParams.get("page") ?? undefined,
          pageSize: url.searchParams.get("pageSize") ?? undefined,
        });
        if (!parsed.success) return fail("Invalid query params", 400, parsed.error.flatten());

        const { type, status, search, page, pageSize } = parsed.data;
        const statusFilter = status === "all" ? undefined : status;

        const [leads, applications, newsletters] = await Promise.all([
          type === "all" || type === "lead"
            ? prisma.lead.findMany({
                where: { status: statusFilter },
                select: {
                  id: true,
                  name: true,
                  company: true,
                  email: true,
                  status: true,
                  createdAt: true,
                  sourcePath: true,
                },
              })
            : Promise.resolve([]),
          type === "all" || type === "application"
            ? prisma.application.findMany({
                where: { status: statusFilter },
                select: {
                  id: true,
                  fullName: true,
                  roleTitle: true,
                  email: true,
                  status: true,
                  createdAt: true,
                  sourcePath: true,
                },
              })
            : Promise.resolve([]),
          type === "all" || type === "newsletter"
            ? prisma.newsletterSubscriber.findMany({
                where: { status: statusFilter },
                select: {
                  id: true,
                  email: true,
                  status: true,
                  createdAt: true,
                  sourcePath: true,
                },
              })
            : Promise.resolve([]),
        ]);

        const merged = normalizeRequestItems({ leads, applications, newsletters }).filter((item) =>
          matchesSearch([item.title, item.subtitle, item.email, item.sourcePath], search),
        );

        const start = (page - 1) * pageSize;
        const data = merged.slice(start, start + pageSize);

        return ok({
          data,
          pagination: {
            total: merged.length,
            page,
            pageSize,
            totalPages: Math.max(Math.ceil(merged.length / pageSize), 1),
          },
        });
      },
    },
  },
});
