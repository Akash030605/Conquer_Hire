import { createFileRoute } from "@tanstack/react-router";
import { newsletterInputSchema } from "@/lib/schemas";
import { fail, getClientIp, ok, parseJson } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export const Route = createFileRoute("/api/newsletter/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const limit = rateLimit(`newsletter:${getClientIp(request) ?? "unknown"}`, {
          limit: 12,
          windowMs: 60_000,
        });
        if (!limit.allowed) {
          return fail("Too many requests. Please retry in a minute.", 429);
        }

        const body = await parseJson(request);
        const parsed = newsletterInputSchema.safeParse(body);
        if (!parsed.success) {
          return fail("Invalid payload", 400, parsed.error.flatten());
        }
        if (parsed.data.honeypot) {
          return ok({ accepted: true });
        }

        const sourceReferrer = request.headers.get("referer");
        const userAgent = request.headers.get("user-agent");
        const ipAddress = getClientIp(request);

        const subscriber = await prisma.newsletterSubscriber.upsert({
          where: { email: parsed.data.email },
          update: {
            sourcePath: parsed.data.sourcePath ?? null,
            sourceReferrer,
            userAgent,
            ipAddress,
            status: "new",
          },
          create: {
            email: parsed.data.email,
            sourcePath: parsed.data.sourcePath ?? null,
            sourceReferrer,
            userAgent,
            ipAddress,
          },
          select: { id: true, createdAt: true, status: true },
        });

        return ok(subscriber, 201);
      },
    },
  },
});
