import { describe, expect, it } from "vitest";
import { createSessionToken, hashPassword, verifyPassword, verifySessionToken } from "./auth";

describe("auth helpers", () => {
  it("hashes and verifies passwords", () => {
    const password = "StrongPassword123!";
    const hash = hashPassword(password);
    expect(verifyPassword(password, hash)).toBe(true);
    expect(verifyPassword("wrong-password", hash)).toBe(false);
  });

  it("creates and verifies session tokens", () => {
    const token = createSessionToken({
      userId: "user_1",
      email: "admin@conquerhire.com",
      exp: Date.now() + 1000 * 60 * 60,
    });
    const session = verifySessionToken(token);
    expect(session?.email).toBe("admin@conquerhire.com");
  });
});
