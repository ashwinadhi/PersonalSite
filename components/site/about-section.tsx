import { Check } from "lucide-react"
import type { AboutContent } from "@/lib/site-records"
import { containerClass, Reveal } from "@/components/site/ui"

export function AboutSection({ about }: { about: AboutContent }) {
  const signoff = about.signoff.split("\n").filter((line) => line.trim())

  return (
    <section id="about" className="scroll-mt-16 bg-white py-20 sm:py-24">
      <div className={containerClass}>
        <div className="grid items-center gap-12 md:grid-cols-2 lg:grid-cols-[240px_minmax(0,1fr)_270px] lg:gap-10">
          <Reveal>
            <figure className="relative mx-auto w-full max-w-[260px] -rotate-2 bg-white p-3 pb-14 shadow-[0_22px_50px_-28px_rgba(14,28,47,0.55)] ring-1 ring-black/5">
              <div className="relative aspect-[4/5] overflow-hidden bg-navy">
                <img src={about.image} alt={about.imageAlt} className="h-full w-full object-cover" />
              </div>
              <figcaption className="absolute inset-x-3 bottom-3 text-center font-hand text-[1.65rem] leading-none text-ink">
                {about.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08}>
            <div>
              <p className="kicker text-lagoon">About</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">About Me</h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-mist sm:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {about.themes.map((theme) => (
                  <li key={theme.title} className="border-t border-line pt-3">
                    <p className="text-sm font-semibold text-ink">{theme.title}</p>
                    <p className="mt-1 text-sm leading-snug text-mist">{theme.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-2 lg:col-span-1">
            <aside className="rounded-2xl bg-lagoon-soft/80 p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-ink">Quick Facts</h3>
              <ul className="mt-4 space-y-3">
                {about.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lagoon" aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              {signoff.length > 0 && (
                <p className="mt-6 font-hand text-[1.7rem] leading-none text-lagoon">
                  {signoff.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
