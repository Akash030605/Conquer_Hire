import { randomBytes, scryptSync, timingSafeEqual, createHmac } from "node:crypto";

const SESSION_COOKIE = "ch_admin_session";

type AdminSession = {
  userId: string;
  email: string;
  exp: number;
};

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

function fromBase64url(input: string): string {
  return Buffer.from(input, "base64url").toString("utf-8");
}

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET ?? "dev-only-change-me";
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const source = Buffer.from(hash, "hex");
  if (candidate.length !== source.length) return false;
  return timingSafeEqual(candidate, source);
}

function sign(payload: string): string {
  return createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
}

export function createSessionToken(session: AdminSession): string {
  const payload = base64url(JSON.stringify(session));
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string): AdminSession | null {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expectedSignature = sign(payload);
  const provided = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);
  if (provided.length !== expected.length) return null;
  if (!timingSafeEqual(provided, expected)) return null;
  const parsed = JSON.parse(fromBase64url(payload)) as AdminSession;
  if (!parsed?.userId || !parsed?.email || !parsed?.exp) return null;
  if (parsed.exp < Date.now()) return null;
  return parsed;
}

export function setSessionCookie(token: string): string {
  const isProduction = process.env.NODE_ENV === "production";
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400${isProduction ? "; Secure" : ""}`;
}

export function clearSessionCookie(): string {
  const isProduction = process.env.NODE_ENV === "production";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isProduction ? "; Secure" : ""}`;
}

export function getSessionFromRequest(request: Request): AdminSession | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) return null;
  const token = cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${SESSION_COOKIE}=`))
    ?.split("=")[1];
  if (!token) return null;
  return verifySessionToken(token);
}
