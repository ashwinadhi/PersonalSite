import { ArrowUpRight } from "lucide-react"
import { contactLinks } from "@/lib/site-content"
import type { ProjectEntry } from "@/lib/portfolio"
import { containerClass, focusRing, Reveal } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export function ProjectsSection({
  projects,
  status,
}: {
  projects: ProjectEntry[]
  status: "loading" | "ready" | "error"
}) {
  return (
    <section id="projects" className="scroll-mt-16 bg-white py-20 sm:py-24">
      <div className={containerClass}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="kicker text-lagoon">Projects</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Things I&apos;ve Built</h2>
            <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
              Selected testing and automation work.
            </p>
          </div>
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-11 items-center gap-1.5 text-sm font-medium text-navy underline-offset-4 hover:underline",
              focusRing,
            )}
          >
            Repositories
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {status === "loading" && <p className="mt-10 text-sm text-mist">Loading projects…</p>}
        {status === "error" && (
          <p className="mt-10 text-sm text-mist">Projects could not be loaded. Please refresh and try again.</p>
        )}
        {status === "ready" && projects.length === 0 && (
          <p className="mt-10 text-sm text-mist">No projects yet.</p>
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const dark = project.tone === "dark"
            return (
              <Reveal key={project.name} delay={index * 0.06}>
                <article
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-2xl border",
                    dark ? "border-navy bg-navy text-white" : "border-line bg-paper-pure text-ink",
                  )}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <ul className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className={cn(
                            "rounded-md px-2 py-1 text-[11px] font-medium uppercase tracking-[0.12em]",
                            dark ? "bg-white/10 text-white/85" : "bg-white text-mist",
                          )}
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className={cn("mt-3 text-sm leading-relaxed sm:text-[15px]", dark ? "text-white/75" : "text-mist")}>
                      {project.description}
                    </p>
                    {project.problem && (
                      <p className={cn("mt-4 text-sm leading-relaxed", dark ? "text-white/80" : "text-ink/80")}>
                        <span className="font-semibold">What it solves. </span>
                        {project.problem}
                      </p>
                    )}
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "mt-6 inline-flex h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-medium",
                          focusRing,
                          dark
                            ? "bg-white text-navy hover:bg-[#e8f5f7] focus-visible:outline-white"
                            : "bg-navy text-white hover:bg-navy-soft",
                        )}
                      >
                        View Project
                        <span className="sr-only">: {project.name}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
