import type { PlaceEntry, SiteCopy } from "@/lib/site-records"
import { containerClass, Reveal } from "@/components/site/ui"

const frameLayout = [
  "md:col-span-7 md:row-span-2 min-h-[280px] md:min-h-[560px]",
  "md:col-span-5 min-h-[230px] md:min-h-[270px]",
  "md:col-span-3 min-h-[220px]",
  "md:col-span-2 min-h-[220px]",
]

export function TravelSection({
  places,
  copy,
}: {
  places: PlaceEntry[]
  copy: SiteCopy
}) {
  const signoff = copy.travelSignoff.split("\n").filter((line) => line.trim())

  return (
    <section id="travel" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className={containerClass}>
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="kicker text-lagoon">Travel</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{copy.travelTitle}</h2>
              {copy.travelLead && <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">{copy.travelLead}</p>}
              {copy.travelBody && (
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-mist sm:text-[15px]">{copy.travelBody}</p>
              )}
            </div>
            {signoff.length > 0 && (
              <p className="font-hand text-[1.85rem] leading-none text-lagoon md:text-right">
                {signoff.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            )}
          </div>
        </Reveal>

        {places.length === 0 ? (
          <p className="mt-10 text-sm text-mist">No places yet.</p>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-4">
            {places.map((frame, index) => (
              <figure
                key={frame.id}
                className={`group relative overflow-hidden rounded-2xl bg-navy ${frameLayout[index % frameLayout.length]}`}
              >
                <img
                  src={frame.image}
                  alt={frame.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07111c]/85 via-[#07111c]/35 to-transparent p-4 pt-16 sm:p-5">
                  <p className="text-base font-semibold text-white sm:text-lg">{frame.title}</p>
                  <p className="mt-0.5 text-sm text-white/80">{frame.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
