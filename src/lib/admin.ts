import { prisma } from "./prisma";
import { getSessionFromRequest } from "./auth";

export type AdminRequestItem = {
  id: string;
  type: "lead" | "application" | "newsletter";
  title: string;
  subtitle: string;
  email: string;
  status: "new" | "in_progress" | "closed" | "spam";
  createdAt: string;
  sourcePath: string | null;
};

export async function requireAdmin(request: Request) {
  const session = getSessionFromRequest(request);
  if (!session) return null;
  const user = await prisma.adminUser.findUnique({ where: { id: session.userId } });
  if (!user || !user.isActive) return null;
  return user;
}

export function normalizeRequestItems(input: {
  leads: Array<{
    id: string;
    name: string;
    company: string;
    email: string;
    status: "new" | "in_progress" | "closed" | "spam";
    createdAt: Date;
    sourcePath: string | null;
  }>;
  applications: Array<{
    id: string;
    fullName: string;
    roleTitle: string;
    email: string;
    status: "new" | "in_progress" | "closed" | "spam";
    createdAt: Date;
    sourcePath: string | null;
  }>;
  newsletters: Array<{
    id: string;
    email: string;
    status: "new" | "in_progress" | "closed" | "spam";
    createdAt: Date;
    sourcePath: string | null;
  }>;
}): AdminRequestItem[] {
  return [
    ...input.leads.map((lead) => ({
      id: lead.id,
      type: "lead" as const,
      title: `${lead.name} (${lead.company})`,
      subtitle: "Company lead",
      email: lead.email,
      status: lead.status,
      createdAt: lead.createdAt.toISOString(),
      sourcePath: lead.sourcePath,
    })),
    ...input.applications.map((application) => ({
      id: application.id,
      type: "application" as const,
      title: `${application.fullName} - ${application.roleTitle}`,
      subtitle: "Job application",
      email: application.email,
      status: application.status,
      createdAt: application.createdAt.toISOString(),
      sourcePath: application.sourcePath,
    })),
    ...input.newsletters.map((newsletter) => ({
      id: newsletter.id,
      type: "newsletter" as const,
      title: newsletter.email,
      subtitle: "Newsletter subscriber",
      email: newsletter.email,
      status: newsletter.status,
      createdAt: newsletter.createdAt.toISOString(),
      sourcePath: newsletter.sourcePath,
    })),
  ].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}
