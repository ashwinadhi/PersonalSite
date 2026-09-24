"use client"

import { useState } from "react"
import { deleteNote, deletePlace, saveAbout, saveNote, savePlace, saveSiteCopy } from "@/app/site-actions"
import { Area, Field, Panel } from "@/components/admin/fields"
import { ImagePicker } from "@/components/admin/image-picker"
import { buttonDark, buttonLine, focusRing } from "@/components/site/ui"
import { journeyTopics, type JourneyTopicId } from "@/lib/site-content"
import type { AboutContent, NoteEntry, NoteInput, PlaceEntry, PlaceInput, SiteCopy } from "@/lib/site-records"
import { cn } from "@/lib/utils"

function lines(value: string) {
  return value.split("\n").map((item) => item.trim()).filter(Boolean)
}

export function AboutPanel({ about, onSaved }: { about: AboutContent; onSaved: (message: string, ok?: boolean) => void }) {
  const [form, setForm] = useState({
    ...about,
    paragraphs: about.paragraphs.join("\n\n"),
    facts: about.facts.join("\n"),
    themes: about.themes.map((theme) => ({ ...theme })),
  })
  const [busy, setBusy] = useState(false)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        setBusy(true)
        saveAbout({
          image: form.image,
          imageAlt: form.imageAlt,
          caption: form.caption,
          paragraphs: form.paragraphs.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean),
          themes: form.themes,
          facts: lines(form.facts),
          signoff: form.signoff,
        })
          .then(() => onSaved("About section updated."))
          .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save About.", false))
          .finally(() => setBusy(false))
      }}
    >
      <Panel title="About Me" text="This is the photo, biography, themes, and quick facts on the homepage.">
        <ImagePicker label="Photo" maxMb={10} value={form.image} onChange={(image) => setForm({ ...form, image })} />
        <Field label="Photo description" id="about-alt" value={form.imageAlt} onChange={(imageAlt) => setForm({ ...form, imageAlt })} />
        <Field label="Handwritten caption" id="about-caption" value={form.caption} onChange={(caption) => setForm({ ...form, caption })} />
        <Area label="Biography" id="about-paragraphs" value={form.paragraphs} onChange={(paragraphs) => setForm({ ...form, paragraphs })} rows={8} hint="Leave a blank line between paragraphs." />
        <div className="grid gap-4 sm:grid-cols-3">
          {form.themes.map((theme, index) => (
            <div key={index} className="space-y-3 rounded-2xl border border-line p-3">
              <Field label={`Theme ${index + 1}`} id={`theme-title-${index}`} value={theme.title} onChange={(title) => setForm({ ...form, themes: form.themes.map((item, itemIndex) => (itemIndex === index ? { ...item, title } : item)) })} />
              <Field label="Detail" id={`theme-text-${index}`} value={theme.text} onChange={(text) => setForm({ ...form, themes: form.themes.map((item, itemIndex) => (itemIndex === index ? { ...item, text } : item)) })} />
            </div>
          ))}
        </div>
        <Area label="Quick facts" id="about-facts" value={form.facts} onChange={(facts) => setForm({ ...form, facts })} hint="One fact per line." />
        <Area label="Handwritten sign-off" id="about-signoff" value={form.signoff} onChange={(signoff) => setForm({ ...form, signoff })} rows={2} hint="Each line is shown separately." />
        <button type="submit" className={buttonDark} disabled={busy}>
          Save about
        </button>
      </Panel>
    </form>
  )
}

const emptyPlace: PlaceInput = { image: "", imageAlt: "", title: "", caption: "", order: 0 }

export function PlacesPanel({
  places,
  copy,
  onSaved,
}: {
  places: PlaceEntry[]
  copy: SiteCopy
  onSaved: (message: string, ok?: boolean) => void
}) {
  const [intro, setIntro] = useState(copy)
  const [form, setForm] = useState(emptyPlace)
  const [placeId, setPlaceId] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="space-y-6">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setBusy(true)
            saveSiteCopy(intro)
              .then(() => onSaved("Travel introduction updated."))
              .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save the introduction.", false))
              .finally(() => setBusy(false))
          }}
        >
          <Panel title="Section introduction" text="The heading and lines above the travel photos.">
            <Field label="Heading" id="travel-title" value={intro.travelTitle} onChange={(travelTitle) => setIntro({ ...intro, travelTitle })} />
            <Field label="Lead" id="travel-lead" value={intro.travelLead} onChange={(travelLead) => setIntro({ ...intro, travelLead })} />
            <Area label="Supporting line" id="travel-body" value={intro.travelBody} onChange={(travelBody) => setIntro({ ...intro, travelBody })} rows={3} />
            <Area label="Handwritten line" id="travel-signoff" value={intro.travelSignoff} onChange={(travelSignoff) => setIntro({ ...intro, travelSignoff })} rows={2} />
            <button type="submit" className={buttonDark} disabled={busy}>
              Save introduction
            </button>
          </Panel>
        </form>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!form.title.trim()) {
              onSaved("A place needs a title.", false)
              return
            }
            setBusy(true)
            savePlace(form, placeId)
              .then(() => {
                setForm(emptyPlace)
                setPlaceId(undefined)
                onSaved(placeId ? "Place updated." : "Place added.")
              })
              .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save that place.", false))
              .finally(() => setBusy(false))
          }}
        >
          <Panel title={placeId ? "Edit place" : "Add place"}>
            <Field label="Title" id="place-title" value={form.title} onChange={(title) => setForm({ ...form, title })} required />
            <Field label="Caption" id="place-caption" value={form.caption} onChange={(caption) => setForm({ ...form, caption })} />
            <ImagePicker label="Photo" value={form.image} onChange={(image) => setForm({ ...form, image })} />
            <Field label="Image description" id="place-alt" value={form.imageAlt} onChange={(imageAlt) => setForm({ ...form, imageAlt })} />
            <Field label="Order" id="place-order" type="number" value={String(form.order)} onChange={(order) => setForm({ ...form, order: Number(order) || 0 })} hint="Lower numbers appear first." />
            <div className="flex flex-wrap gap-3">
              <button type="submit" className={buttonDark} disabled={busy}>
                {placeId ? "Update place" : "Add place"}
              </button>
              {placeId && (
                <button type="button" className={buttonLine} onClick={() => { setPlaceId(undefined); setForm(emptyPlace) }}>
                  Cancel
                </button>
              )}
            </div>
          </Panel>
        </form>
      </div>

      <ul className="space-y-3">
        {places.map((place) => (
          <li key={place.id} className="overflow-hidden rounded-3xl border border-line bg-white">
            <img src={place.image} alt="" className="h-36 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-semibold">{place.title}</h3>
              <p className="mt-1 text-sm text-mist">{place.caption}</p>
              <div className="mt-3 flex gap-3">
                <button
                  type="button"
                  className={cn("text-sm font-medium text-lagoon", focusRing)}
                  onClick={() => {
                    setPlaceId(place.id)
                    setForm({ image: place.image, imageAlt: place.imageAlt, title: place.title, caption: place.caption, order: place.order })
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className={cn("text-sm font-medium text-mist", focusRing)}
                  onClick={() => {
                    if (!window.confirm(`Delete ${place.title}?`)) return
                    deletePlace(place.id)
                      .then(() => onSaved("Place deleted."))
                      .catch((error) => onSaved(error instanceof Error ? error.message : "Could not delete that place.", false))
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
        {places.length === 0 && <li className="text-sm text-mist">No places stored yet.</li>}
      </ul>
    </div>
  )
}

const emptyNote: NoteInput = {
  category: "",
  title: "",
  description: "",
  topic: "overview",
  image: "",
  imageAlt: "",
  order: 0,
}

export function NotesPanel({
  notes,
  copy,
  onSaved,
}: {
  notes: NoteEntry[]
  copy: SiteCopy
  onSaved: (message: string, ok?: boolean) => void
}) {
  const [intro, setIntro] = useState(copy)
  const [form, setForm] = useState(emptyNote)
  const [noteId, setNoteId] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <div className="space-y-6">
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setBusy(true)
            saveSiteCopy({ ...copy, notesTitle: intro.notesTitle, notesIntro: intro.notesIntro })
              .then(() => onSaved("Notes introduction updated."))
              .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save the introduction.", false))
              .finally(() => setBusy(false))
          }}
        >
          <Panel title="Section introduction" text="The heading and paragraph above the note cards.">
            <Field label="Heading" id="notes-title" value={intro.notesTitle} onChange={(notesTitle) => setIntro({ ...intro, notesTitle })} />
            <Area label="Introduction" id="notes-intro" value={intro.notesIntro} onChange={(notesIntro) => setIntro({ ...intro, notesIntro })} rows={3} />
            <button type="submit" className={buttonDark} disabled={busy}>
              Save introduction
            </button>
          </Panel>
        </form>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (!form.title.trim()) {
              onSaved("A note needs a title.", false)
              return
            }
            setBusy(true)
            saveNote(form, noteId)
              .then(() => {
                setForm(emptyNote)
                setNoteId(undefined)
                onSaved(noteId ? "Note updated." : "Note added.")
              })
              .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save that note.", false))
              .finally(() => setBusy(false))
          }}
        >
          <Panel title={noteId ? "Edit note" : "Add note"}>
            <Field label="Category" id="note-category" value={form.category} onChange={(category) => setForm({ ...form, category })} placeholder="API" />
            <Field label="Title" id="note-title" value={form.title} onChange={(title) => setForm({ ...form, title })} required />
            <Area label="Description" id="note-description" value={form.description} onChange={(description) => setForm({ ...form, description })} />
            <label className="block text-sm font-medium" htmlFor="note-topic">
              Read more opens
              <select
                id="note-topic"
                value={form.topic}
                onChange={(event) => setForm({ ...form, topic: event.target.value as JourneyTopicId })}
                className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base text-ink outline-none focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/25"
              >
                {journeyTopics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.label}
                  </option>
                ))}
              </select>
            </label>
            <ImagePicker label="Photo" value={form.image} onChange={(image) => setForm({ ...form, image })} />
            <Field label="Image description" id="note-alt" value={form.imageAlt} onChange={(imageAlt) => setForm({ ...form, imageAlt })} />
            <Field label="Order" id="note-order" type="number" value={String(form.order)} onChange={(order) => setForm({ ...form, order: Number(order) || 0 })} />
            <div className="flex flex-wrap gap-3">
              <button type="submit" className={buttonDark} disabled={busy}>
                {noteId ? "Update note" : "Add note"}
              </button>
              {noteId && (
                <button type="button" className={buttonLine} onClick={() => { setNoteId(undefined); setForm(emptyNote) }}>
                  Cancel
                </button>
              )}
            </div>
          </Panel>
        </form>
      </div>

      <ul className="space-y-3">
        {notes.map((note) => (
          <li key={note.id} className="rounded-3xl border border-line bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lagoon">{note.category}</p>
            <h3 className="mt-1 font-semibold">{note.title}</h3>
            <p className="mt-1 text-sm text-mist">{note.description}</p>
            <div className="mt-3 flex gap-3">
              <button
                type="button"
                className={cn("text-sm font-medium text-lagoon", focusRing)}
                onClick={() => {
                  setNoteId(note.id)
                  setForm({
                    category: note.category,
                    title: note.title,
                    description: note.description,
                    topic: note.topic,
                    image: note.image,
                    imageAlt: note.imageAlt,
                    order: note.order,
                  })
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className={cn("text-sm font-medium text-mist", focusRing)}
                onClick={() => {
                  if (!window.confirm(`Delete ${note.title}?`)) return
                  deleteNote(note.id)
                    .then(() => onSaved("Note deleted."))
                    .catch((error) => onSaved(error instanceof Error ? error.message : "Could not delete that note.", false))
                }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {notes.length === 0 && <li className="text-sm text-mist">No notes stored yet.</li>}
      </ul>
    </div>
  )
}
