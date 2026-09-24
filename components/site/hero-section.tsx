"use client"

import { ArrowRight } from "lucide-react"
import { buttonLight, buttonOutlineLight, containerClass } from "@/components/site/ui"

export function HeroSection({
  image,
  onExploreJourney,
  onViewTravel,
}: {
  image: string
  onExploreJourney: () => void
  onViewTravel: () => void
}) {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(7,17,28,0.96) 0%, rgba(7,17,28,0.9) 32%, rgba(7,17,28,0.62) 58%, rgba(7,17,28,0.28) 100%)",
        }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{ background: "linear-gradient(180deg, rgba(7,17,28,0.35), rgba(7,17,28,0.55))" }}
      />

      <div className={`${containerClass} relative z-10 py-16 sm:py-20`}>
        <div className="rise max-w-xl">
          <p className="font-hand text-[2rem] leading-none text-white/95 sm:text-4xl">Hi, I&apos;m</p>
          <h1 className="mt-2 text-[2.65rem] font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Ashwin Adhikari
          </h1>
          <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white sm:text-xs sm:tracking-[0.18em]">
            QA Engineer
            <span className="px-1.5 text-lagoon-bright" aria-hidden="true">
              |
            </span>
            Traveler
            <span className="px-1.5 text-lagoon-bright" aria-hidden="true">
              |
            </span>
            Lifelong Learner
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white sm:text-lg">
            I build better digital experiences through quality and explore the world to collect stories, not just pictures.
          </p>
          <p className="mt-4 font-hand text-2xl leading-tight text-white/95 lg:hidden">
            Same person. Two big passions.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={onExploreJourney} className={`${buttonLight} group w-full sm:w-auto`}>
              Explore My QA Journey
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </button>
            <button type="button" onClick={onViewTravel} className={`${buttonOutlineLight} group w-full sm:w-auto`}>
              View My Travel Stories
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-12 right-10 z-10 hidden text-right text-white lg:block xl:right-16">
        <p className="font-hand text-[2rem] leading-none">Same person.</p>
        <p className="mt-1 font-hand text-[2rem] leading-none">Two big passions.</p>
        <svg viewBox="0 0 128 28" className="ml-auto mt-3 h-6 w-28 text-white/80" aria-hidden="true">
          <path
            d="M2 18c22-14 40-14 54-2s28 16 70-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  )
}
