"use client"

import type { KeyboardEvent } from "react"
import { Braces, ClipboardCheck, Database, Infinity as InfinityIcon, Workflow } from "lucide-react"
import { testingTypes, toolCards, toolNames, type JourneyTopicId } from "@/lib/site-content"
import type { JourneyTopicContent } from "@/lib/site-records"
import type { ProjectEntry, TimelineEntry } from "@/lib/portfolio"
import { containerClass, focusRing, Reveal } from "@/components/site/ui"
import { cn } from "@/lib/utils"

const toolIcons = {
  manual: ClipboardCheck,
  api: Braces,
  automation: Workflow,
  database: Database,
  agile: InfinityIcon,
  overview: ClipboardCheck,
} as const

export function QaJourney({
  topic,
  onTopicChange,
  onOpenTopic,
  timeline,
  projects,
  status,
  image,
  topics,
}: {
  topic: JourneyTopicId
  onTopicChange: (topic: JourneyTopicId) => void
  onOpenTopic: (topic: JourneyTopicId) => void
  timeline: TimelineEntry[]
  projects: ProjectEntry[]
  status: "loading" | "ready" | "error"
  image: string
  topics: JourneyTopicContent[]
}) {
  const current = topics.find((item) => item.id === topic) ?? topics[0]
  const entries = timeline.filter((item) => item.topics.includes(topic))

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const ids = topics.map((item) => item.id)
    const index = ids.indexOf(topic)
    let next = index

    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % ids.length
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + ids.length) % ids.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = ids.length - 1
    else return

    event.preventDefault()
    const id = ids[next]
    onTopicChange(id)
    document.getElementById(`journey-tab-${id}`)?.focus()
  }

  return (
    <section id="journey" className="scroll-mt-16">
      <div className="bg-navy py-20 text-white sm:py-24">
        <div className={containerClass}>
          <Reveal>
            <p className="font-hand text-3xl leading-none text-lagoon-bright">My Journey</p>
            <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">QA Journey</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/78 sm:text-lg">
              From manual testing to automation, I&apos;ve grown by solving real problems, learning new tools, and building
              quality into every stage of the software lifecycle.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {toolCards.map((card, index) => {
              const Icon = toolIcons[card.topic]
              return (
                <Reveal key={card.topic} delay={index * 0.04}>
                  <button
                    type="button"
                    onClick={() => onOpenTopic(card.topic)}
                    className={cn(
                      "flex h-full w-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:border-lagoon-bright/50 hover:bg-white/[0.07] motion-reduce:hover:translate-y-0",
                      focusRing,
                      "focus-visible:outline-lagoon-bright",
                    )}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-lagoon-bright">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="mt-4 text-base font-semibold">{card.title}</span>
                    <span className="mt-1.5 text-sm leading-relaxed text-white/68">{card.text}</span>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>

      <div id="journey-detail" className="scroll-mt-24 bg-paper py-16 sm:py-20">
        <div className={containerClass}>
          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[12.5rem_minmax(0,1fr)_16rem]">
            <nav className="min-w-0 max-w-full lg:sticky lg:top-24" aria-label="QA journey topics">
              <div
                role="tablist"
                aria-label="QA skills"
                onKeyDown={onTabKeyDown}
                className="flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-col lg:overflow-visible [&::-webkit-scrollbar]:hidden"
              >
                {topics.map((item) => {
                  const selected = item.id === topic
                  return (
                    <button
                      key={item.id}
                      id={`journey-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="journey-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => onTopicChange(item.id)}
                      className={cn(
                        "shrink-0 rounded-full px-3.5 py-2 text-left text-sm font-medium transition lg:w-full lg:rounded-xl lg:px-3 lg:py-2.5",
                        focusRing,
                        selected ? "bg-lagoon-soft text-lagoon" : "text-mist hover:bg-white hover:text-ink",
                      )}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </nav>

            <div
              id="journey-panel"
              role="tabpanel"
              aria-labelledby={`journey-tab-${current.id}`}
              tabIndex={0}
              className="min-w-0 rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_-32px_rgba(14,28,47,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon sm:p-8"
            >
              <div key={current.id} className="rise">
                <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{current.title}</h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mist sm:text-base">{current.body}</p>

                {projects
                  .filter((project) => current.id !== "overview" && project.topics.includes(current.id))
                  .map((project) => (
                    <ProjectCallout
                      key={project.id}
                      name={project.name}
                      text={project.description}
                      href={project.href}
                    />
                  ))}

                {status === "loading" && <p className="mt-6 text-sm text-mist">Loading experience…</p>}
                {status === "error" && (
                  <p className="mt-6 text-sm text-mist">Work experience could not be loaded. Please refresh and try again.</p>
                )}
                {status === "ready" && entries.length === 0 && (
                  <p className="mt-6 text-sm text-mist">No roles in this view yet.</p>
                )}

                {entries.length > 0 && (
                  <div className="relative mt-8 border-l border-line pl-7">
                    {entries.map((entry) => (
                      <article key={entry.id} className="relative pb-9 last:pb-0">
                        <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full bg-lagoon ring-4 ring-white" />
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">{entry.years}</p>
                        <h4 className="mt-1 text-xl font-semibold text-ink">{entry.role}</h4>
                        <p className="text-sm text-mist">{entry.context}</p>
                        {entry.summary && <p className="mt-3 text-sm leading-relaxed text-ink/80">{entry.summary}</p>}
                        <ul className="mt-3 space-y-2">
                          {entry.points.map((point) => (
                            <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                              <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-lagoon" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        {entry.tools.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {entry.tools.map((tool) => (
                              <li
                                key={tool}
                                className="rounded-md bg-lagoon-soft px-2 py-1 text-xs font-medium text-lagoon"
                              >
                                {tool}
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <aside className="min-w-0 space-y-4">
              <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink">QA Skills & Tools</h3>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">Testing types</p>
                <ul className="mt-3 space-y-2">
                  {testingTypes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-lagoon" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">Tools & technologies</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {toolNames.map((tool) => (
                    <li key={tool} className="rounded-md border border-line bg-paper px-2 py-1 text-xs font-medium text-ink">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="relative overflow-hidden rounded-2xl">
                <img
                  src={image}
                  alt="Snow-covered peaks rising above a mountain lake"
                  className="h-52 w-full object-cover sm:h-56"
                  loading="lazy"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-[#07111c]/85 via-[#07111c]/25 to-transparent p-5">
                  <p className="font-hand text-[1.75rem] leading-none text-white">
                    Test today.
                    <br />
                    Explore tomorrow.
                  </p>
                </figcaption>
              </figure>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCallout({ name, text, href }: { name: string; text: string; href: string }) {
  return (
    <div className="mt-6 rounded-xl border border-line bg-paper px-4 py-4">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-lagoon">Related project</p>
      <p className="mt-1 font-semibold text-ink">{name}</p>
      <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("mt-3 inline-flex text-sm font-medium text-lagoon underline-offset-4 hover:underline", focusRing)}
        >
          View Project
          <span className="sr-only">: {name}</span>
        </a>
      )}
    </div>
  )
}
