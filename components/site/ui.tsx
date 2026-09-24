import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export const containerClass = "mx-auto w-full max-w-[1160px] px-5 sm:px-8"

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon"

export const focusRingLight =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition duration-200 disabled:pointer-events-none disabled:opacity-60"

export const buttonLight = cn(
  buttonBase,
  "bg-white text-navy hover:bg-[#e8f5f7]",
  focusRingLight,
)

export const buttonOutlineLight = cn(
  buttonBase,
  "border border-white/75 bg-transparent text-white hover:bg-white hover:text-navy",
  focusRingLight,
)

export const buttonDark = cn(
  buttonBase,
  "bg-navy text-white hover:bg-navy-soft",
  focusRing,
)

export const buttonLine = cn(
  buttonBase,
  "border border-line bg-white text-navy hover:border-navy/20 hover:bg-paper",
  focusRing,
)

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M3 28.5h30M6 28.5 14 12l5 8 6-12 6 20.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Reveal({
  children,
  className,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return <div className={cn("rise", className)}>{children}</div>
}
