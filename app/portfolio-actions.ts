"use server"

import { assertAdmin } from "@/lib/admin-session"
import {
  mapExperience,
  mapProject,
  starterExperience,
  starterProjects,
  type ExperienceInput,
  type ProjectInput,
} from "@/lib/portfolio"
import { getSupabase } from "@/lib/supabase"

function explain(error: { message?: string } | null, fallback: string) {
  const raw = error?.message || fallback
  const message = /schema cache|does not exist|relation/i.test(raw)
    ? "Supabase tables are missing. Run supabase/schema.sql in the SQL editor, then try again."
    : raw
  console.error(message)
  return message
}

export async function ensurePortfolioSeeded() {
  let supabase
  try {
    supabase = getSupabase()
  } catch (error) {
    const message = error instanceof Error ? error.message : "Supabase is not configured."
    console.error(message)
    return { ok: false as const, error: message }
  }

  const meta = await supabase.from("portfolio_meta").select("seeded").eq("id", "portfolio").maybeSingle()
  if (meta.error) return { ok: false as const, error: explain(meta.error, "Could not read portfolio settings.") }
  if (meta.data?.seeded) return { ok: true as const }

  const [experienceCount, projectCount] = await Promise.all([
    supabase.from("experience").select("id", { count: "exact", head: true }),
    supabase.from("projects").select("id", { count: "exact", head: true }),
  ])
  if (experienceCount.error) return { ok: false as const, error: explain(experienceCount.error, "Could not read work experience.") }
  if (projectCount.error) return { ok: false as const, error: explain(projectCount.error, "Could not read projects.") }

  if (!experienceCount.count) {
    const inserted = await supabase.from("experience").insert(
      starterExperience.map((entry) => ({
        years: entry.years,
        role: entry.role,
        context: entry.context,
        summary: entry.summary,
        points: entry.points,
        tools: entry.tools,
        topics: entry.topics,
        sort_order: entry.order,
      })),
    )
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save the starting work experience.") }
  }

  if (!projectCount.count) {
    const inserted = await supabase.from("projects").insert(
      starterProjects.map((entry) => ({
        name: entry.name,
        description: entry.description,
        problem: entry.problem,
        technologies: entry.technologies,
        href: entry.href,
        image: entry.image,
        image_alt: entry.imageAlt,
        tone: entry.tone,
        topics: entry.topics,
        sort_order: entry.order,
      })),
    )
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save the starting projects.") }
  }

  const marked = await supabase.from("portfolio_meta").upsert({
    id: "portfolio",
    seeded: true,
    seeded_at: new Date().toISOString(),
  })
  if (marked.error) return { ok: false as const, error: explain(marked.error, "Could not finish portfolio setup.") }
  return { ok: true as const }
}

export async function readPortfolio() {
  let supabase
  try {
    supabase = getSupabase()
  } catch (error) {
    const message = error instanceof Error ? error.message : "Supabase is not configured."
    console.error(message)
    return { ok: false as const, error: message, experience: [], projects: [] }
  }

  const [experienceResult, projectResult] = await Promise.all([
    supabase.from("experience").select("*").order("sort_order", { ascending: true }),
    supabase.from("projects").select("*").order("sort_order", { ascending: true }),
  ])

  if (experienceResult.error) {
    return { ok: false as const, error: explain(experienceResult.error, "Could not read work experience."), experience: [], projects: [] }
  }
  if (projectResult.error) {
    return { ok: false as const, error: explain(projectResult.error, "Could not read projects."), experience: [], projects: [] }
  }

  return {
    ok: true as const,
    experience: (experienceResult.data ?? []).map((row) =>
      mapExperience(row.id, {
        years: row.years,
        role: row.role,
        context: row.context,
        summary: row.summary,
        points: row.points,
        tools: row.tools,
        topics: row.topics,
        order: row.sort_order,
      }),
    ),
    projects: (projectResult.data ?? []).map((row, index) =>
      mapProject(
        row.id,
        {
          name: row.name,
          description: row.description,
          problem: row.problem,
          technologies: row.technologies,
          href: row.href,
          image: row.image,
          imageAlt: row.image_alt,
          tone: row.tone,
          topics: row.topics,
          order: row.sort_order,
        },
        index,
      ),
    ),
  }
}

function experiencePayload(entry: ExperienceInput) {
  const topics = entry.topics.length ? entry.topics : (["overview"] as ExperienceInput["topics"])
  return {
    years: entry.years.trim(),
    role: entry.role.trim(),
    context: entry.context.trim(),
    summary: entry.summary.trim(),
    points: entry.points.map((point) => point.trim()).filter(Boolean),
    tools: entry.tools.map((tool) => tool.trim()).filter(Boolean),
    topics,
    sort_order: Number.isFinite(entry.order) ? entry.order : 0,
    updated_at: new Date().toISOString(),
  }
}

function projectPayload(entry: ProjectInput) {
  return {
    name: entry.name.trim(),
    description: entry.description.trim(),
    problem: entry.problem.trim(),
    technologies: entry.technologies.map((item) => item.trim()).filter(Boolean),
    href: entry.href.trim(),
    image: entry.image.trim() || "/images/project-auto.jpg",
    image_alt: entry.imageAlt.trim() || "Project image",
    tone: entry.tone === "light" ? "light" : "dark",
    topics: entry.topics,
    sort_order: Number.isFinite(entry.order) ? entry.order : 0,
    updated_at: new Date().toISOString(),
  }
}

export async function saveExperience(entry: ExperienceInput, id?: string) {
  assertAdmin()
  const supabase = getSupabase()
  const payload = experiencePayload(entry)
  const result = id
    ? await supabase.from("experience").update(payload).eq("id", id)
    : await supabase.from("experience").insert(payload)
  if (result.error) throw new Error(explain(result.error, "Could not save that role."))
}

export async function deleteExperience(id: string) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("experience").delete().eq("id", id)
  if (result.error) throw new Error(explain(result.error, "Could not delete that role."))
}

export async function saveProject(entry: ProjectInput, id?: string) {
  assertAdmin()
  const supabase = getSupabase()
  const payload = projectPayload(entry)
  const result = id
    ? await supabase.from("projects").update(payload).eq("id", id)
    : await supabase.from("projects").insert(payload)
  if (result.error) throw new Error(explain(result.error, "Could not save that project."))
}

export async function deleteProject(id: string) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("projects").delete().eq("id", id)
  if (result.error) throw new Error(explain(result.error, "Could not delete that project."))
}
