import { createHmac, timingSafeEqual } from "crypto"
import { cookies } from "next/headers"

const COOKIE = "portfolio_admin"

function expectedToken() {
  const secret = process.env.ADMIN_PASSWORD || process.env.SUPABASE_SERVICE_ROLE_KEY || "portfolio-admin"
  return createHmac("sha256", secret).update("portfolio-admin-session").digest("hex")
}

export function adminPasswordRequired() {
  return Boolean(process.env.ADMIN_PASSWORD)
}

export function isAdmin() {
  if (!adminPasswordRequired()) return true
  const token = cookies().get(COOKIE)?.value
  const expected = expectedToken()
  if (!token || token.length !== expected.length) return false
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected))
}

export function grantAdminSession() {
  cookies().set(COOKIE, expectedToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })
}

export function assertAdmin() {
  if (!isAdmin()) throw new Error("Not authorized to change portfolio records.")
}
