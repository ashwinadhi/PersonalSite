"use server"

import { assertAdmin } from "@/lib/admin-session"
import { journeyTopics, type JourneyTopicId } from "@/lib/site-content"
import {
  defaultAbout,
  defaultCopy,
  defaultJourneyTopics,
  defaultNotes,
  defaultPlaces,
  type AboutContent,
  type InboxMessage,
  type JourneyTopicContent,
  type NoteEntry,
  type NoteInput,
  type PlaceEntry,
  type PlaceInput,
  type SiteCopy,
} from "@/lib/site-records"
import { getSupabase } from "@/lib/supabase"

const topicIds = new Set<string>(journeyTopics.map((topic) => topic.id))

function explain(error: { message?: string } | null, fallback: string) {
  const raw = error?.message || fallback
  const message = /schema cache|does not exist|relation|is_read/i.test(raw)
    ? "New content tables are missing. Run supabase/content.sql in the SQL editor, then refresh."
    : raw
  return message
}

function asTopic(value: unknown): JourneyTopicId {
  return typeof value === "string" && topicIds.has(value) ? (value as JourneyTopicId) : "overview"
}

function textList(value: unknown) {
  if (!Array.isArray(value)) return []
  return value.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean)
}

function themesFrom(value: unknown) {
  if (!Array.isArray(value)) return defaultAbout.themes
  const themes = value
    .map((item) => {
      if (!item || typeof item !== "object") return null
      const record = item as { title?: unknown; text?: unknown }
      const title = typeof record.title === "string" ? record.title.trim() : ""
      const text = typeof record.text === "string" ? record.text.trim() : ""
      return title ? { title, text } : null
    })
    .filter((item): item is { title: string; text: string } => Boolean(item))
  return themes.length ? themes : defaultAbout.themes
}

function mapAbout(row: {
  image?: string | null
  image_alt?: string | null
  caption?: string | null
  paragraphs?: string[] | null
  themes?: unknown
  facts?: string[] | null
  signoff?: string | null
}): AboutContent {
  const paragraphs = textList(row.paragraphs)
  const facts = textList(row.facts)
  return {
    image: row.image || defaultAbout.image,
    imageAlt: row.image_alt || defaultAbout.imageAlt,
    caption: row.caption || defaultAbout.caption,
    paragraphs: paragraphs.length ? paragraphs : defaultAbout.paragraphs,
    themes: themesFrom(row.themes),
    facts: facts.length ? facts : defaultAbout.facts,
    signoff: row.signoff || defaultAbout.signoff,
  }
}

function mapCopy(row: {
  travel_title?: string | null
  travel_lead?: string | null
  travel_body?: string | null
  travel_signoff?: string | null
  notes_title?: string | null
  notes_intro?: string | null
  hero_image?: string | null
  contact_image?: string | null
  journey_image?: string | null
  logo_image?: string | null
} | null): SiteCopy {
  if (!row) return defaultCopy
  return {
    travelTitle: row.travel_title || defaultCopy.travelTitle,
    travelLead: row.travel_lead || defaultCopy.travelLead,
    travelBody: row.travel_body || defaultCopy.travelBody,
    travelSignoff: row.travel_signoff || defaultCopy.travelSignoff,
    notesTitle: row.notes_title || defaultCopy.notesTitle,
    notesIntro: row.notes_intro || defaultCopy.notesIntro,
    heroImage: row.hero_image || defaultCopy.heroImage,
    contactImage: row.contact_image || defaultCopy.contactImage,
    journeyImage: row.journey_image || defaultCopy.journeyImage,
    logoImage: typeof row.logo_image === "string" ? row.logo_image : "",
  }
}

export async function ensureSiteContent() {
  const supabase = getSupabase()
  const meta = await supabase.from("portfolio_meta").select("seeded").eq("id", "site").maybeSingle()
  if (meta.error) return { ok: false as const, error: explain(meta.error, "Could not read site content.") }
  if (meta.data?.seeded) return { ok: true as const }

  const about = await supabase.from("about").select("id").eq("id", "profile").maybeSingle()
  if (about.error) return { ok: false as const, error: explain(about.error, "Could not read About.") }
  if (!about.data) {
    const inserted = await supabase.from("about").insert({
      id: "profile",
      image: defaultAbout.image,
      image_alt: defaultAbout.imageAlt,
      caption: defaultAbout.caption,
      paragraphs: defaultAbout.paragraphs,
      themes: defaultAbout.themes,
      facts: defaultAbout.facts,
      signoff: defaultAbout.signoff,
    })
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save About.") }
  }

  const copy = await supabase.from("site_copy").select("id").eq("id", "main").maybeSingle()
  if (copy.error) return { ok: false as const, error: explain(copy.error, "Could not read section text.") }
  if (!copy.data) {
    const inserted = await supabase.from("site_copy").insert({
      id: "main",
      travel_title: defaultCopy.travelTitle,
      travel_lead: defaultCopy.travelLead,
      travel_body: defaultCopy.travelBody,
      travel_signoff: defaultCopy.travelSignoff,
      notes_title: defaultCopy.notesTitle,
      notes_intro: defaultCopy.notesIntro,
    })
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save section text.") }
  }

  const places = await supabase.from("places").select("id").limit(1)
  if (places.error) return { ok: false as const, error: explain(places.error, "Could not read places.") }
  if (!places.data?.length) {
    const inserted = await supabase.from("places").insert(
      defaultPlaces.map((place) => ({
        image: place.image,
        image_alt: place.imageAlt,
        title: place.title,
        caption: place.caption,
        sort_order: place.order,
      })),
    )
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save places.") }
  }

  const notesResult = await supabase.from("notes").select("id").limit(1)
  if (notesResult.error) return { ok: false as const, error: explain(notesResult.error, "Could not read notes.") }
  if (!notesResult.data?.length) {
    const inserted = await supabase.from("notes").insert(
      defaultNotes.map((note) => ({
        category: note.category,
        title: note.title,
        description: note.description,
        topic: note.topic,
        image: note.image,
        image_alt: note.imageAlt,
        sort_order: note.order,
      })),
    )
    if (inserted.error) return { ok: false as const, error: explain(inserted.error, "Could not save notes.") }
  }

  const marked = await supabase.from("portfolio_meta").upsert({
    id: "site",
    seeded: true,
    seeded_at: new Date().toISOString(),
  })
  if (marked.error) return { ok: false as const, error: explain(marked.error, "Could not finish site setup.") }
  return { ok: true as const }
}

export async function readSiteContent() {
  try {
    const ready = await ensureSiteContent()
    if (!ready.ok) return { ok: false as const, error: ready.error, about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }

    const supabase = getSupabase()
    const [aboutResult, copyResult, placesResult, notesResult] = await Promise.all([
      supabase.from("about").select("*").eq("id", "profile").maybeSingle(),
      supabase.from("site_copy").select("*").eq("id", "main").maybeSingle(),
      supabase.from("places").select("*").order("sort_order", { ascending: true }),
      supabase.from("notes").select("*").order("sort_order", { ascending: true }),
    ])
    if (aboutResult.error) return { ok: false as const, error: explain(aboutResult.error, "Could not read About."), about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }
    if (copyResult.error) return { ok: false as const, error: explain(copyResult.error, "Could not read section text."), about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }
    if (placesResult.error) return { ok: false as const, error: explain(placesResult.error, "Could not read places."), about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }
    if (notesResult.error) return { ok: false as const, error: explain(notesResult.error, "Could not read notes."), about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }

    return {
      ok: true as const,
      about: aboutResult.data ? mapAbout(aboutResult.data) : defaultAbout,
      copy: mapCopy(copyResult.data),
      places: (placesResult.data ?? []).map((row) => ({
        id: row.id as string,
        image: row.image || "/images/travel-lake.jpg",
        imageAlt: row.image_alt || row.title || "Travel photo",
        title: row.title || "",
        caption: row.caption || "",
        order: typeof row.sort_order === "number" ? row.sort_order : 0,
      })),
      notes: (notesResult.data ?? []).map((row, index) => ({
        id: row.id as string,
        category: row.category || "",
        title: row.title || "",
        description: row.description || "",
        topic: asTopic(row.topic),
        image: row.image || "/images/journey.jpg",
        imageAlt: row.image_alt || row.title || "Note image",
        order: typeof row.sort_order === "number" ? row.sort_order : index,
      })),
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not read site content."
    console.error(message)
    return { ok: false as const, error: message, about: defaultAbout, copy: defaultCopy, places: [] as PlaceEntry[], notes: [] as NoteEntry[] }
  }
}

export async function saveAbout(about: AboutContent) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("about").upsert({
    id: "profile",
    image: about.image.trim() || defaultAbout.image,
    image_alt: about.imageAlt.trim() || defaultAbout.imageAlt,
    caption: about.caption.trim(),
    paragraphs: about.paragraphs.map((item) => item.trim()).filter(Boolean),
    themes: about.themes.map((theme) => ({ title: theme.title.trim(), text: theme.text.trim() })).filter((theme) => theme.title),
    facts: about.facts.map((item) => item.trim()).filter(Boolean),
    signoff: about.signoff.trim(),
    updated_at: new Date().toISOString(),
  })
  if (result.error) throw new Error(explain(result.error, "Could not save About."))
}

export async function saveSiteCopy(copy: SiteCopy) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("site_copy").upsert({
    id: "main",
    travel_title: copy.travelTitle.trim() || defaultCopy.travelTitle,
    travel_lead: copy.travelLead.trim(),
    travel_body: copy.travelBody.trim(),
    travel_signoff: copy.travelSignoff.trim(),
    notes_title: copy.notesTitle.trim() || defaultCopy.notesTitle,
    notes_intro: copy.notesIntro.trim(),
    updated_at: new Date().toISOString(),
  })
  if (result.error) throw new Error(explain(result.error, "Could not save section text."))
}

export async function savePageImages(copy: Pick<SiteCopy, "heroImage" | "contactImage" | "journeyImage" | "logoImage">) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("site_copy").upsert({
    id: "main",
    hero_image: copy.heroImage.trim() || defaultCopy.heroImage,
    contact_image: copy.contactImage.trim() || defaultCopy.contactImage,
    journey_image: copy.journeyImage.trim() || defaultCopy.journeyImage,
    logo_image: copy.logoImage.trim(),
    updated_at: new Date().toISOString(),
  })
  if (result.error) throw new Error(explain(result.error, "Could not save those photos. Run supabase/content.sql again so the photo columns exist."))
}

export async function savePlace(place: PlaceInput, id?: string) {
  assertAdmin()
  const supabase = getSupabase()
  const payload = {
    image: place.image.trim() || "/images/travel-lake.jpg",
    image_alt: place.imageAlt.trim() || place.title.trim() || "Travel photo",
    title: place.title.trim(),
    caption: place.caption.trim(),
    sort_order: Number.isFinite(place.order) ? place.order : 0,
    updated_at: new Date().toISOString(),
  }
  const result = id
    ? await supabase.from("places").update(payload).eq("id", id)
    : await supabase.from("places").insert(payload)
  if (result.error) throw new Error(explain(result.error, "Could not save that place."))
}

export async function deletePlace(id: string) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("places").delete().eq("id", id)
  if (result.error) throw new Error(explain(result.error, "Could not delete that place."))
}

export async function saveNote(note: NoteInput, id?: string) {
  assertAdmin()
  const supabase = getSupabase()
  const payload = {
    category: note.category.trim(),
    title: note.title.trim(),
    description: note.description.trim(),
    topic: asTopic(note.topic),
    image: note.image.trim() || "/images/journey.jpg",
    image_alt: note.imageAlt.trim() || note.title.trim() || "Note image",
    sort_order: Number.isFinite(note.order) ? note.order : 0,
    updated_at: new Date().toISOString(),
  }
  const result = id ? await supabase.from("notes").update(payload).eq("id", id) : await supabase.from("notes").insert(payload)
  if (result.error) throw new Error(explain(result.error, "Could not save that note."))
}

export async function deleteNote(id: string) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("notes").delete().eq("id", id)
  if (result.error) throw new Error(explain(result.error, "Could not delete that note."))
}

function mapMessage(row: {
  id: string
  name?: string | null
  email?: string | null
  message?: string | null
  created_at?: string | null
  is_read?: boolean | null
}): InboxMessage {
  return {
    id: row.id,
    name: row.name || "Visitor",
    email: row.email || "",
    message: row.message || "",
    createdAt: row.created_at || new Date().toISOString(),
    isRead: Boolean(row.is_read),
  }
}

export async function readMessages() {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("messages").select("id, name, email, message, created_at, is_read").order("created_at", { ascending: false }).limit(50)
  if (result.error) return { ok: false as const, error: explain(result.error, "Could not read messages."), messages: [] as InboxMessage[] }
  return { ok: true as const, messages: (result.data ?? []).map(mapMessage) }
}

export async function markMessageRead(id: string, isRead: boolean) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("messages").update({ is_read: isRead }).eq("id", id)
  if (result.error) throw new Error(explain(result.error, "Could not update that message."))
}

export async function markAllMessagesRead() {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("messages").update({ is_read: true }).eq("is_read", false)
  if (result.error) throw new Error(explain(result.error, "Could not update messages."))
}

export async function readJourneyTopics() {
  try {
    const supabase = getSupabase()
    const existing = await supabase.from("journey_topics").select("*").order("sort_order", { ascending: true })
    if (existing.error) {
      return { ok: false as const, error: explain(existing.error, "Could not read the journey timeline."), topics: defaultJourneyTopics }
    }
    if (!existing.data?.length) {
      const inserted = await supabase.from("journey_topics").insert(
        defaultJourneyTopics.map((topic) => ({
          id: topic.id,
          label: topic.label,
          title: topic.title,
          body: topic.body,
          sort_order: topic.order,
        })),
      )
      if (inserted.error) {
        return { ok: false as const, error: explain(inserted.error, "Could not save the journey timeline."), topics: defaultJourneyTopics }
      }
      return { ok: true as const, topics: defaultJourneyTopics }
    }
    const topics = existing.data
      .map((row, index) => ({
        id: asTopic(row.id),
        label: row.label || "",
        title: row.title || "",
        body: row.body || "",
        order: typeof row.sort_order === "number" ? row.sort_order : index,
      }))
      .filter((topic, index, list) => list.findIndex((item) => item.id === topic.id) === index)
    return { ok: true as const, topics: topics.length ? topics : defaultJourneyTopics }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not read the journey timeline."
    return { ok: false as const, error: message, topics: defaultJourneyTopics }
  }
}

export async function saveJourneyTopics(topics: JourneyTopicContent[]) {
  assertAdmin()
  const supabase = getSupabase()
  const result = await supabase.from("journey_topics").upsert(
    topics.map((topic) => ({
      id: topic.id,
      label: topic.label.trim(),
      title: topic.title.trim(),
      body: topic.body.trim(),
      sort_order: topic.order,
      updated_at: new Date().toISOString(),
    })),
  )
  if (result.error) throw new Error(explain(result.error, "Could not save the journey timeline."))
}
