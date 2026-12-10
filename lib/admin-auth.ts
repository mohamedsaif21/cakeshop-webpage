import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "shafa_admin_session";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 8;

export class AdminAuthConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AdminAuthConfigurationError";
  }
}

function getAdminPassword(): string {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) {
    throw new AdminAuthConfigurationError("Set ADMIN_PASSWORD to enable owner sign-in.");
  }
  return password;
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new AdminAuthConfigurationError(
      "Set ADMIN_SESSION_SECRET to a random value of at least 32 characters."
    );
  }
  return secret;
}

function sign(value: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(value).digest();
}

export function authenticateAdmin(password: string): boolean {
  const secret = getSessionSecret();
  const expected = sign(getAdminPassword(), secret);
  const candidate = sign(password, secret);
  return timingSafeEqual(candidate, expected);
}

export function createAdminSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ expiresAt: Date.now() + ADMIN_SESSION_MAX_AGE * 1000 })
  ).toString("base64url");
  const signature = sign(payload, getSessionSecret()).toString("base64url");
  return `${payload}.${signature}`;
}

export function verifyAdminSession(token: string | undefined): boolean {
  if (!token) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra !== undefined) return false;

  const expected = sign(payload, getSessionSecret());
  const provided = Buffer.from(signature, "base64url");
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return false;
  }

  try {
    const data: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return (
      typeof data === "object" &&
      data !== null &&
      "expiresAt" in data &&
      typeof data.expiresAt === "number" &&
      data.expiresAt > Date.now()
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}
