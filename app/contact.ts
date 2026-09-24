"use server"

import { sendContactEmail } from "@/app/email"
import { getSupabase } from "@/lib/supabase"

export async function submitContactMessage(input: { name: string; email: string; message: string }) {
  const name = input.name.trim()
  const email = input.email.trim()
  const message = input.message.trim()

  if (!name || !email || !message) {
    return { success: false as const, error: "Please fill out all fields" }
  }

  try {
    const supabase = getSupabase()
    const saved = await supabase.from("messages").insert({ name, email, message })
    if (saved.error) {
      console.error("Could not save contact message:", saved.error.message)
      return { success: false as const, error: "Failed to send message. Please try again later." }
    }
  } catch (error) {
    console.error("Could not save contact message:", error)
    return { success: false as const, error: "Failed to send message. Please try again later." }
  }

  const emailResult = await sendContactEmail(name, email, message)
  if (!emailResult.success) {
    const detail =
      emailResult.error === "Email delivery is not configured."
        ? "The message was saved, but email is not set up yet."
        : "The message was saved, but the email could not be sent. Please try again later."
    return { success: false as const, error: detail }
  }

  return { success: true as const }
}
