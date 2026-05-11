import { z } from "zod";

export const requestStatusSchema = z.enum(["new", "in_progress", "closed", "spam"]);

export const leadInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  company: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  industry: z.string().trim().min(1).max(120),
  requirement: z.string().trim().min(1).max(120),
  positions: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  sourcePath: z.string().trim().max(200).optional(),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export const applicationInputSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  currentCompany: z.string().trim().max(120).optional().or(z.literal("")),
  experience: z.string().trim().max(40).optional().or(z.literal("")),
  linkedInUrl: z.string().trim().url().max(240).optional().or(z.literal("")),
  resumeUrl: z.string().trim().url().max(500).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  roleTitle: z.string().trim().min(2).max(160),
  department: z.string().trim().min(2).max(80),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  employmentType: z.string().trim().max(80).optional().or(z.literal("")),
  sourcePath: z.string().trim().max(200).optional(),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export const newsletterInputSchema = z.object({
  email: z.string().trim().email().max(160),
  sourcePath: z.string().trim().max(200).optional(),
  honeypot: z.string().max(0).optional().or(z.literal("")),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(128),
});

export const adminListQuerySchema = z.object({
  type: z.enum(["all", "lead", "application", "newsletter"]).default("all"),
  status: z.enum(["all", "new", "in_progress", "closed", "spam"]).default("all"),
  search: z.string().trim().max(120).default(""),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10),
});

export const adminPatchSchema = z.object({
  status: requestStatusSchema,
  adminNotes: z.string().trim().max(2000).optional().or(z.literal("")),
});
