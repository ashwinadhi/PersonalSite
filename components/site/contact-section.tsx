import type React from "react"
import { Github, Linkedin, Mail } from "lucide-react"
import { contactLinks, type SectionId } from "@/lib/site-content"
import { buttonDark, containerClass, focusRing, focusRingLight } from "@/components/site/ui"
import { cn } from "@/lib/utils"

type FormData = {
  name: string
  email: string
  message: string
}

const fieldClass =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base text-ink outline-none transition placeholder:text-[#667384] focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/25"

export function ContactSection({
  formData,
  isSubmitting,
  onChange,
  onSubmit,
  onNavigate,
  image,
}: {
  formData: FormData
  isSubmitting: boolean
  onChange: (field: keyof FormData, value: string) => void
  onSubmit: (event: React.FormEvent) => void
  onNavigate: (id: SectionId) => void
  image: string
}) {
  return (
    <div className="relative overflow-hidden text-white">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07111c]/92 via-[#07111c]/82 to-[#07111c]/70" />

      <section id="contact" className="relative scroll-mt-16 py-20 sm:py-24">
        <div className={containerClass}>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
            <div>
              <p className="kicker text-lagoon-bright">Get in touch</p>
              <h2 className="mt-3 max-w-xl text-[1.9rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s build something reliable — and explore somewhere new.
              </h2>
              <ul className="mt-8 space-y-3">
                <li>
                  <a
                    href={`mailto:${contactLinks.email}`}
                    className={cn("flex min-h-11 items-center gap-3 rounded-xl py-1", focusRingLight)}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                        Email
                      </span>
                      <span className="block break-all text-sm sm:text-base">{contactLinks.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={contactLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("flex min-h-11 items-center gap-3 rounded-xl py-1", focusRingLight)}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                        LinkedIn
                      </span>
                      <span className="block text-sm sm:text-base">Ashwin Adhikari</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={contactLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn("flex min-h-11 items-center gap-3 rounded-xl py-1", focusRingLight)}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/75">
                        GitHub
                      </span>
                      <span className="block text-sm sm:text-base">ashwinadhi</span>
                    </span>
                  </a>
                </li>
              </ul>
              <p className="mt-8 font-hand text-3xl leading-none text-white">Thanks for visiting.</p>
            </div>

            <div className="rounded-2xl bg-paper-pure p-5 text-ink shadow-[0_24px_60px_-30px_rgba(0,0,0,0.65)] sm:p-7">
              <h3 className="text-xl font-semibold">Send a message</h3>
              <form className="mt-5 space-y-4" onSubmit={onSubmit}>
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(event) => onChange("name", event.target.value)}
                    className={fieldClass}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(event) => onChange("email", event.target.value)}
                    className={fieldClass}
                    placeholder="Your email"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(event) => onChange("message", event.target.value)}
                    className={`${fieldClass} resize-y`}
                    placeholder="Your message"
                    required
                  />
                </div>
                <button type="submit" className={cn(buttonDark, "w-full")} disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/15">
        <div className={cn(containerClass, "flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between")}>
          <p className="text-sm text-white/75">© {new Date().getFullYear()} Ashwin Adhikari. All rights reserved.</p>
          <div className="flex gap-5 text-sm">
            <button type="button" onClick={() => onNavigate("journey")} className={cn("text-white/80 hover:text-white", focusRingLight)}>
              QA
            </button>
            <button type="button" onClick={() => onNavigate("travel")} className={cn("text-white/80 hover:text-white", focusRingLight)}>
              Travel
            </button>
            <button type="button" onClick={() => onNavigate("about")} className={cn("text-white/80 hover:text-white", focusRingLight)}>
              Grow
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
