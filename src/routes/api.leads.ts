import { createFileRoute } from "@tanstack/react-router";
import { leadInputSchema } from "@/lib/schemas";
import { fail, getClientIp, ok, parseJson } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export const Route = createFileRoute("/api/leads")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const limit = rateLimit(`leads:${getClientIp(request) ?? "unknown"}`, {
          limit: 10,
          windowMs: 60_000,
        });
        if (!limit.allowed) {
          return fail("Too many requests. Please retry in a minute.", 429);
        }

        const body = await parseJson(request);
        const parsed = leadInputSchema.safeParse(body);
        if (!parsed.success) {
          return fail("Invalid payload", 400, parsed.error.flatten());
        }
        if (parsed.data.honeypot) {
          return ok({ accepted: true });
        }

        const sourceReferrer = request.headers.get("referer");
        const userAgent = request.headers.get("user-agent");
        const ipAddress = getClientIp(request);
        const lead = await prisma.lead.create({
          data: {
            name: parsed.data.name,
            company: parsed.data.company,
            email: parsed.data.email,
            phone: parsed.data.phone || null,
            industry: parsed.data.industry,
            requirement: parsed.data.requirement,
            positions: parsed.data.positions || null,
            message: parsed.data.message || null,
            sourcePath: parsed.data.sourcePath ?? null,
            sourceReferrer,
            userAgent,
            ipAddress,
          },
          select: { id: true, status: true, createdAt: true },
        });

        return ok(lead, 201);
      },
    },
  },
});
