"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navItems, type SectionId } from "@/lib/site-content"
import { buttonDark, containerClass, focusRing, Mark } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export function SiteNav({
  activeSection,
  logo,
  onNavigate,
}: {
  activeSection: string
  logo: string
  onNavigate: (id: SectionId) => void
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!logo) return
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']")
    if (!link) {
      link = document.createElement("link")
      link.rel = "icon"
      document.head.appendChild(link)
    }
    link.href = logo
  }, [logo])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const go = (id: SectionId) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-line bg-white/95 shadow-[0_10px_30px_-18px_rgba(14,28,47,0.45)] backdrop-blur-md"
          : "border-transparent bg-white",
      )}
    >
      <a
        href="#hero"
        onClick={(event) => {
          event.preventDefault()
          go("hero")
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className={cn(containerClass, "flex h-full items-center justify-between gap-4")}>
        <button
          type="button"
          onClick={() => go("hero")}
          className={cn("flex min-w-0 items-center gap-2.5 rounded-lg text-left", focusRing)}
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-navy text-lagoon-bright">
            {logo ? <img src={logo} alt="" className="h-full w-full object-cover" /> : <Mark className="h-5 w-5" />}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-semibold text-ink sm:text-[15px]">Ashwin Adhikari</span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-mist xl:block">
              QA Engineer · Traveler
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-2.5 py-2 text-[13px] font-medium text-mist transition-colors hover:text-ink",
                  focusRing,
                  active && "text-ink",
                )}
              >
                {item.label}
                {active && <span className="absolute inset-x-2.5 -bottom-0.5 h-px bg-lagoon" />}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go("contact")} className={cn(buttonDark, "hidden h-10 px-4 lg:inline-flex")}>
            Let&apos;s Connect
          </button>
          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden",
              focusRing,
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="menu-in fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper px-5 py-6 lg:hidden"
        >
          <ul className="mx-auto flex max-w-lg flex-col">
            {navItems.map((item) => {
              const active = activeSection === item.id
              return (
                <li key={item.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => go(item.id)}
                    aria-current={active ? "true" : undefined}
                    className={cn(
                      "flex min-h-12 w-full items-center justify-between py-3 text-left text-lg font-medium text-ink",
                      focusRing,
                      active && "text-lagoon",
                    )}
                  >
                    {item.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-lagoon" />}
                  </button>
                </li>
              )
            })}
          </ul>
          <button type="button" onClick={() => go("contact")} className={cn(buttonDark, "mt-6 w-full max-w-lg")}>
            Let&apos;s Connect
          </button>
        </nav>
      )}
    </header>
  )
}
