import nodemailer from "nodemailer"

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return entities[character]
  })
}

function createEmailTemplate(name: string, email: string, message: string) {
  return `
    <h2>New contact form message</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
    <hr />
    <p>Sent from the portfolio contact form.</p>
  `
}

function smtpSettings() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASSWORD?.replace(/\s/g, "")
  const port = Number(process.env.SMTP_PORT || 587)
  const secure = process.env.SMTP_SECURE === "true" || port === 465
  const from = process.env.SMTP_FROM || user

  return { host, user, pass, port, secure, from, to: from }
}

export async function sendContactEmail(name: string, email: string, message: string) {
  const smtp = smtpSettings()

  if (!smtp.host || !smtp.user || !smtp.pass || !smtp.from) {
    console.error("Contact email is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASSWORD, and SMTP_FROM.")
    return { success: false as const, error: "Email delivery is not configured." }
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: { user: smtp.user, pass: smtp.pass },
    })

    await transporter.sendMail({
      from: smtp.from,
      to: smtp.to,
      replyTo: email,
      subject: `New message from ${name}`,
      html: createEmailTemplate(name, email, message),
    })

    return { success: true as const }
  } catch (error) {
    console.error("Error sending email:", error)
    return { success: false as const, error: "Failed to send email" }
  }
}
