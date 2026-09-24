import { ArrowRight } from "lucide-react"
import type { JourneyTopicId } from "@/lib/site-content"
import type { NoteEntry, SiteCopy } from "@/lib/site-records"
import { containerClass, focusRing, Reveal } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export function NotesSection({
  notes,
  copy,
  onOpenTopic,
}: {
  notes: NoteEntry[]
  copy: SiteCopy
  onOpenTopic: (topic: JourneyTopicId) => void
}) {
  return (
    <section id="notes" className="scroll-mt-16 bg-navy py-20 text-white sm:py-24">
      <div className={containerClass}>
        <Reveal>
          <p className="kicker text-lagoon-bright">Blog / Notes</p>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">{copy.notesTitle}</h2>
          {copy.notesIntro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{copy.notesIntro}</p>
          )}
        </Reveal>

        {notes.length === 0 ? (
          <p className="mt-10 text-sm text-white/70">No notes yet.</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {notes.map((note, index) => (
              <Reveal key={note.id} delay={index * 0.05}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-paper-pure text-ink">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={note.image} alt={note.imageAlt} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-lagoon">{note.category}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{note.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{note.description}</p>
                    <button
                      type="button"
                      onClick={() => onOpenTopic(note.topic)}
                      className={cn("group mt-4 inline-flex h-11 items-center gap-1.5 text-sm font-medium text-lagoon", focusRing)}
                    >
                      Read more
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      <span className="sr-only"> about {note.title}</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
