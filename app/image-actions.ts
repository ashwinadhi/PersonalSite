"use server"

import { assertAdmin } from "@/lib/admin-session"
import { getSupabase } from "@/lib/supabase"

const BUCKET = "portfolio-images"
const DEFAULT_MAX_BYTES = 5 * 1024 * 1024
const ABOUT_MAX_BYTES = 10 * 1024 * 1024
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"]

export type StoredImage = {
  name: string
  url: string
}

async function ensureBucket(maxBytes: number) {
  const supabase = getSupabase()
  const options = {
    public: true,
    fileSizeLimit: maxBytes > DEFAULT_MAX_BYTES ? "10MB" : "5MB",
    allowedMimeTypes: IMAGE_TYPES,
  }
  const existing = await supabase.storage.getBucket(BUCKET)
  if (existing.data) {
    if (maxBytes > DEFAULT_MAX_BYTES) {
      const updated = await supabase.storage.updateBucket(BUCKET, options)
      if (updated.error) throw new Error(updated.error.message)
    }
    return supabase
  }
  const created = await supabase.storage.createBucket(BUCKET, options)
  if (created.error && !/already exists/i.test(created.error.message)) {
    throw new Error(created.error.message)
  }
  return supabase
}

export async function listPortfolioImages() {
  assertAdmin()
  try {
    const supabase = await ensureBucket(DEFAULT_MAX_BYTES)
    const listed = await supabase.storage.from(BUCKET).list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } })
    if (listed.error) return { ok: false as const, error: listed.error.message, images: [] as StoredImage[] }
    const images = (listed.data ?? [])
      .filter((file) => file.name && !file.name.startsWith("."))
      .map((file) => ({
        name: file.name,
        url: supabase.storage.from(BUCKET).getPublicUrl(file.name).data.publicUrl,
      }))
    return { ok: true as const, images }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load images."
    return { ok: false as const, error: message, images: [] as StoredImage[] }
  }
}

export async function uploadPortfolioImage(formData: FormData) {
  assertAdmin()
  const file = formData.get("file")
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false as const, error: "Choose an image file." }
  }
  if (!file.type.startsWith("image/")) {
    return { ok: false as const, error: "That file is not an image." }
  }
  const requested = Number(formData.get("maxMb"))
  const maxBytes = requested === 10 ? ABOUT_MAX_BYTES : DEFAULT_MAX_BYTES
  if (file.size > maxBytes) {
    return { ok: false as const, error: `Use an image smaller than ${maxBytes / (1024 * 1024)} MB.` }
  }

  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg"
  const base = file.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(0, 40) || "photo"
  const name = `${Date.now()}-${base}.${extension}`
  const bytes = Buffer.from(await file.arrayBuffer())

  try {
    const supabase = await ensureBucket(maxBytes)
    const uploaded = await supabase.storage.from(BUCKET).upload(name, bytes, { contentType: file.type, upsert: false })
    if (uploaded.error) return { ok: false as const, error: uploaded.error.message }
    return { ok: true as const, url: supabase.storage.from(BUCKET).getPublicUrl(uploaded.data.path).data.publicUrl, name: uploaded.data.path }
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Could not upload that image." }
  }
}

export async function deletePortfolioImage(name: string) {
  assertAdmin()
  const supabase = getSupabase()
  const removed = await supabase.storage.from(BUCKET).remove([name])
  if (removed.error) throw new Error(removed.error.message)
}
