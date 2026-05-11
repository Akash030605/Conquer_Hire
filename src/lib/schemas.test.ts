import { describe, expect, it } from "vitest";
import { leadInputSchema, applicationInputSchema, newsletterInputSchema } from "./schemas";

describe("input schemas", () => {
  it("accepts valid lead payload", () => {
    const result = leadInputSchema.safeParse({
      name: "Akash Sharma",
      company: "Conquer Hire",
      email: "akash@example.com",
      industry: "IT Services",
      requirement: "IT Hiring",
      honeypot: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid application payload", () => {
    const result = applicationInputSchema.safeParse({
      fullName: "A",
      email: "bad-email",
      roleTitle: "",
      department: "",
      honeypot: "",
    });
    expect(result.success).toBe(false);
  });

  it("accepts newsletter payload", () => {
    const result = newsletterInputSchema.safeParse({
      email: "subscriber@example.com",
      honeypot: "",
    });
    expect(result.success).toBe(true);
  });
});
