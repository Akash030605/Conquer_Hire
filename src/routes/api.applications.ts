import { createFileRoute } from "@tanstack/react-router";
import { applicationInputSchema } from "@/lib/schemas";
import { fail, getClientIp, ok, parseJson } from "@/lib/http";
import { rateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export const Route = createFileRoute("/api/applications")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const limit = rateLimit(`applications:${getClientIp(request) ?? "unknown"}`, {
          limit: 8,
          windowMs: 60_000,
        });
        if (!limit.allowed) {
          return fail("Too many requests. Please retry in a minute.", 429);
        }

        const body = await parseJson(request);
        const parsed = applicationInputSchema.safeParse(body);
        if (!parsed.success) {
          return fail("Invalid payload", 400, parsed.error.flatten());
        }
        if (parsed.data.honeypot) {
          return ok({ accepted: true });
        }

        const sourceReferrer = request.headers.get("referer");
        const userAgent = request.headers.get("user-agent");
        const ipAddress = getClientIp(request);
        const application = await prisma.application.create({
          data: {
            fullName: parsed.data.fullName,
            email: parsed.data.email,
            phone: parsed.data.phone || null,
            currentCompany: parsed.data.currentCompany || null,
            experience: parsed.data.experience || null,
            linkedInUrl: parsed.data.linkedInUrl || null,
            resumeUrl: parsed.data.resumeUrl || null,
            message: parsed.data.message || null,
            roleTitle: parsed.data.roleTitle,
            department: parsed.data.department,
            location: parsed.data.location || null,
            employmentType: parsed.data.employmentType || null,
            sourcePath: parsed.data.sourcePath ?? null,
            sourceReferrer,
            userAgent,
            ipAddress,
          },
          select: { id: true, status: true, createdAt: true },
        });

        return ok(application, 201);
      },
    },
  },
});
