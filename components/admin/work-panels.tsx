"use client"

import { useState } from "react"
import { deleteExperience, deleteProject, saveExperience, saveProject } from "@/app/portfolio-actions"
import { Area, Field, Panel, TopicPicker } from "@/components/admin/fields"
import { ImagePicker } from "@/components/admin/image-picker"
import { buttonDark, buttonLine, focusRing } from "@/components/site/ui"
import type { ExperienceInput, ProjectEntry, ProjectInput, TimelineEntry } from "@/lib/portfolio"
import type { JourneyTopicId } from "@/lib/site-content"
import { cn } from "@/lib/utils"

function lines(value: string) {
  return value.split("\n").map((item) => item.trim()).filter(Boolean)
}

function commas(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean)
}

const emptyExperience = {
  years: "",
  role: "",
  context: "",
  summary: "",
  points: "",
  tools: "",
  topics: ["overview"] as JourneyTopicId[],
  order: 0,
}

const emptyProject = {
  name: "",
  description: "",
  problem: "",
  technologies: "",
  href: "",
  image: "",
  imageAlt: "",
  tone: "dark" as "dark" | "light",
  topics: [] as JourneyTopicId[],
  order: 0,
}

export function ExperiencePanel({
  experience,
  onSaved,
}: {
  experience: TimelineEntry[]
  onSaved: (message: string, ok?: boolean) => void
}) {
  const [form, setForm] = useState(emptyExperience)
  const [entryId, setEntryId] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)
  const toggle = (topic: JourneyTopicId) =>
    setForm((current) => ({
      ...current,
      topics: current.topics.includes(topic) ? current.topics.filter((item) => item !== topic) : [...current.topics, topic],
    }))

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!form.role.trim() || !form.context.trim()) {
            onSaved("A role needs a title and a company.", false)
            return
          }
          const payload: ExperienceInput = {
            years: form.years,
            role: form.role,
            context: form.context,
            summary: form.summary,
            points: lines(form.points),
            tools: commas(form.tools),
            topics: form.topics,
            order: Number(form.order) || 0,
          }
          setBusy(true)
          saveExperience(payload, entryId)
            .then(() => {
              setForm(emptyExperience)
              setEntryId(undefined)
              onSaved(entryId ? "Role updated." : "Role added.")
            })
            .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save that role.", false))
            .finally(() => setBusy(false))
        }}
      >
        <Panel title={entryId ? "Edit role" : "Add role"}>
          <Field label="Years" id="years" value={form.years} onChange={(years) => setForm({ ...form, years })} placeholder="Dec 2024 - Present" />
          <Field label="Role" id="role" value={form.role} onChange={(role) => setForm({ ...form, role })} required />
          <Field label="Company" id="company" value={form.context} onChange={(context) => setForm({ ...form, context })} required />
          <Area label="Summary" id="summary" value={form.summary} onChange={(summary) => setForm({ ...form, summary })} />
          <Area label="Responsibilities" id="points" value={form.points} onChange={(points) => setForm({ ...form, points })} hint="One responsibility per line." />
          <Field label="Tools" id="tools" value={form.tools} onChange={(tools) => setForm({ ...form, tools })} placeholder="Selenium, Postman" hint="Separate tools with commas." />
          <TopicPicker selected={form.topics} onToggle={toggle} />
          <Field label="Order" id="experience-order" type="number" value={String(form.order)} onChange={(order) => setForm({ ...form, order: Number(order) || 0 })} />
          <div className="flex flex-wrap gap-3">
            <button type="submit" className={buttonDark} disabled={busy}>{entryId ? "Update role" : "Add role"}</button>
            {entryId && <button type="button" className={buttonLine} onClick={() => { setEntryId(undefined); setForm(emptyExperience) }}>Cancel</button>}
          </div>
        </Panel>
      </form>
      <ul className="space-y-3">
        {experience.map((entry) => (
          <li key={entry.id} className="rounded-3xl border border-line bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lagoon">{entry.years}</p>
            <h3 className="mt-1 font-semibold">{entry.role}</h3>
            <p className="text-sm text-mist">{entry.context}</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className={cn("text-sm font-medium text-lagoon", focusRing)}
                onClick={() => {
                  setEntryId(entry.id)
                  setForm({
                    years: entry.years,
                    role: entry.role,
                    context: entry.context,
                    summary: entry.summary,
                    points: entry.points.join("\n"),
                    tools: entry.tools.join(", "),
                    topics: entry.topics,
                    order: entry.order,
                  })
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className={cn("text-sm font-medium text-mist", focusRing)}
                onClick={() => {
                  if (!window.confirm(`Delete ${entry.role}?`)) return
                  deleteExperience(entry.id)
                    .then(() => onSaved("Role deleted."))
                    .catch(() => onSaved("Could not delete that role.", false))
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {experience.length === 0 && <li className="text-sm text-mist">No roles stored yet.</li>}
      </ul>
    </div>
  )
}

export function ProjectsPanel({
  projects,
  onSaved,
}: {
  projects: ProjectEntry[]
  onSaved: (message: string, ok?: boolean) => void
}) {
  const [form, setForm] = useState(emptyProject)
  const [projectId, setProjectId] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)
  const toggle = (topic: JourneyTopicId) =>
    setForm((current) => ({
      ...current,
      topics: current.topics.includes(topic) ? current.topics.filter((item) => item !== topic) : [...current.topics, topic],
    }))

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!form.name.trim() || !form.description.trim()) {
            onSaved("A project needs a name and a description.", false)
            return
          }
          const payload: ProjectInput = {
            name: form.name,
            description: form.description,
            problem: form.problem,
            technologies: commas(form.technologies),
            href: form.href,
            image: form.image,
            imageAlt: form.imageAlt,
            tone: form.tone,
            topics: form.topics,
            order: Number(form.order) || 0,
          }
          setBusy(true)
          saveProject(payload, projectId)
            .then(() => {
              setForm(emptyProject)
              setProjectId(undefined)
              onSaved(projectId ? "Project updated." : "Project added.")
            })
            .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save that project.", false))
            .finally(() => setBusy(false))
        }}
      >
        <Panel title={projectId ? "Edit project" : "Add project"}>
          <Field label="Name" id="project-name" value={form.name} onChange={(name) => setForm({ ...form, name })} required />
          <Area label="Description" id="project-description" value={form.description} onChange={(description) => setForm({ ...form, description })} />
          <Area label="What it solves" id="project-problem" value={form.problem} onChange={(problem) => setForm({ ...form, problem })} />
          <Field label="Technologies" id="technologies" value={form.technologies} onChange={(technologies) => setForm({ ...form, technologies })} placeholder="Selenium, JavaScript, Jenkins" hint="Separate technologies with commas." />
          <Field label="Project link" id="project-link" value={form.href} onChange={(href) => setForm({ ...form, href })} placeholder="https://github.com/..." />
          <ImagePicker label="Photo" value={form.image} onChange={(image) => setForm({ ...form, image })} />
          <Field label="Image description" id="project-alt" value={form.imageAlt} onChange={(imageAlt) => setForm({ ...form, imageAlt })} />
          <label className="block text-sm font-medium" htmlFor="project-tone">
            Card style
            <select id="project-tone" value={form.tone} onChange={(event) => setForm({ ...form, tone: event.target.value === "light" ? "light" : "dark" })} className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base outline-none focus-visible:border-lagoon">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
          <TopicPicker selected={form.topics} onToggle={toggle} />
          <Field label="Order" id="project-order" type="number" value={String(form.order)} onChange={(order) => setForm({ ...form, order: Number(order) || 0 })} />
          <div className="flex flex-wrap gap-3">
            <button type="submit" className={buttonDark} disabled={busy}>{projectId ? "Update project" : "Add project"}</button>
            {projectId && <button type="button" className={buttonLine} onClick={() => { setProjectId(undefined); setForm(emptyProject) }}>Cancel</button>}
          </div>
        </Panel>
      </form>
      <ul className="space-y-3">
        {projects.map((project) => (
          <li key={project.id} className="rounded-3xl border border-line bg-white p-4">
            <h3 className="font-semibold">{project.name}</h3>
            <p className="mt-1 text-sm text-mist">{project.description}</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className={cn("text-sm font-medium text-lagoon", focusRing)}
                onClick={() => {
                  setProjectId(project.id)
                  setForm({
                    name: project.name,
                    description: project.description,
                    problem: project.problem,
                    technologies: project.technologies.join(", "),
                    href: project.href,
                    image: project.image,
                    imageAlt: project.imageAlt,
                    tone: project.tone,
                    topics: project.topics,
                    order: project.order,
                  })
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className={cn("text-sm font-medium text-mist", focusRing)}
                onClick={() => {
                  if (!window.confirm(`Delete ${project.name}?`)) return
                  deleteProject(project.id)
                    .then(() => onSaved("Project deleted."))
                    .catch(() => onSaved("Could not delete that project.", false))
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {projects.length === 0 && <li className="text-sm text-mist">No projects stored yet.</li>}
      </ul>
    </div>
  )
}
