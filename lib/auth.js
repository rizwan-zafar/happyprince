import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "hp_admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("JWT_SECRET is not set in .env");
  return s;
}

export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);

export function signAdminToken(admin) {
  return jwt.sign({ role: "admin", adminId: admin.id, name: admin.name }, secret(), { expiresIn: MAX_AGE });
}

export function verifyAdminToken(token) {
  try {
    const payload = jwt.verify(token, secret());
    return payload?.role === "admin" ? payload : null;
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? verifyAdminToken(token) : null;
}

// Every admin page and server action calls this; proxy.js is only the first gate.
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export const sessionCookieOptions = {
  httpOnly: true,
  // Secure only when the site is really on https, so local `npm start` can log in.
  secure: (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://"),
  sameSite: "lax",
  path: "/",
  maxAge: MAX_AGE,
};
