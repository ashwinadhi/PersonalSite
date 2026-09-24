"use server"

import { adminPasswordRequired, grantAdminSession, isAdmin } from "@/lib/admin-session"

export async function adminAccess() {
  return { required: adminPasswordRequired(), unlocked: isAdmin() }
}

export async function unlockAdmin(password: string) {
  const expected = process.env.ADMIN_PASSWORD
  if (expected && password !== expected) {
    return { ok: false as const, error: "That password is not correct." }
  }
  grantAdminSession()
  return { ok: true as const }
}
