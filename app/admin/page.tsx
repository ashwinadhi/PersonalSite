"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { adminAccess, unlockAdmin } from "@/app/admin-auth"
import { readPortfolio } from "@/app/portfolio-actions"
import { readJourneyTopics, readMessages, readSiteContent } from "@/app/site-actions"
import { AboutPanel, NotesPanel, PlacesPanel } from "@/components/admin/content-panels"
import { ImagesPanel } from "@/components/admin/images-panel"
import { JourneyPanel } from "@/components/admin/journey-panel"
import { InboxPanel } from "@/components/admin/inbox-panel"
import { ExperiencePanel, ProjectsPanel } from "@/components/admin/work-panels"
import { buttonDark, focusRing } from "@/components/site/ui"
import type { ProjectEntry, TimelineEntry } from "@/lib/portfolio"
import { defaultAbout, defaultCopy, defaultJourneyTopics, type AboutContent, type InboxMessage, type JourneyTopicContent, type NoteEntry, type PlaceEntry, type SiteCopy } from "@/lib/site-records"
import { cn } from "@/lib/utils"

type Section = "inbox" | "images" | "about" | "journey" | "places" | "notes" | "experience" | "projects"

const nav: { id: Section; label: string }[] = [
  { id: "inbox", label: "Inbox" },
  { id: "images", label: "Images" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "places", label: "Places" },
  { id: "notes", label: "Notes" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
]

const titles: Record<Section, string> = {
  inbox: "Messages",
  images: "Images",
  about: "About Me",
  journey: "QA Journey",
  places: "Places I've Explored",
  notes: "Blog notes",
  experience: "Work experience",
  projects: "Projects",
}

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false)
  const [passwordRequired, setPasswordRequired] = useState(true)
  const [password, setPassword] = useState("")
  const [notice, setNotice] = useState("")
  const [section, setSection] = useState<Section>("inbox")
  const [experience, setExperience] = useState<TimelineEntry[]>([])
  const [projects, setProjects] = useState<ProjectEntry[]>([])
  const [about, setAbout] = useState<AboutContent>(defaultAbout)
  const [copy, setCopy] = useState<SiteCopy>(defaultCopy)
  const [places, setPlaces] = useState<PlaceEntry[]>([])
  const [notes, setNotes] = useState<NoteEntry[]>([])
  const [journeyTopics, setJourneyTopics] = useState<JourneyTopicContent[]>(defaultJourneyTopics)
  const [messages, setMessages] = useState<InboxMessage[]>([])
  const [inboxError, setInboxError] = useState("")
  const [flag, setFlag] = useState<InboxMessage | null>(null)
  const [revision, setRevision] = useState(0)
  const primed = useRef(false)
  const reloadMessages = useRef<() => void>(() => undefined)

  const unread = messages.filter((message) => !message.isRead).length

  const refreshWork = async () => {
    const data = await readPortfolio()
    if (!data.ok) {
      setNotice(data.error)
      return
    }
    setExperience(data.experience)
    setProjects(data.projects)
  }

  const refreshSite = async () => {
    const site = await readSiteContent()
    if (!site.ok) {
      setNotice(site.error)
      return
    }
    setAbout(site.about)
    setCopy(site.copy)
    setPlaces(site.places)
    setNotes(site.notes)
    const journey = await readJourneyTopics()
    if (journey.ok && journey.topics.length) setJourneyTopics(journey.topics)
    else if (!journey.ok) setNotice(journey.error)
    setRevision((current) => current + 1)
  }

  useEffect(() => {
    adminAccess()
      .then((access) => {
        setPasswordRequired(access.required)
        if (!access.required || access.unlocked) setUnlocked(true)
      })
      .catch(() => setNotice("Could not check admin access."))
  }, [])

  useEffect(() => {
    if (!unlocked) return
    let stop = false
    const loadMessages = async () => {
      const data = await readMessages()
      if (stop) return
      if (!data.ok) {
        setInboxError(data.error)
        return
      }
      setInboxError("")
      const isFirst = !primed.current
      primed.current = true
      setMessages((current) => {
        if (!isFirst) {
          const known = new Set(current.map((message) => message.id))
          const arrived = data.messages.find((message) => !known.has(message.id) && !message.isRead)
          if (arrived) setFlag(arrived)
        }
        return data.messages
      })
    }
    reloadMessages.current = () => {
      loadMessages().catch(() => undefined)
    }
    refreshWork().catch(() => setNotice("Could not load work experience and projects."))
    refreshSite().catch(() => setNotice("Could not load site content."))
    loadMessages().catch(() => setInboxError("Could not load messages."))
    const timer = window.setInterval(() => {
      loadMessages().catch(() => undefined)
    }, 4000)
    return () => {
      stop = true
      window.clearInterval(timer)
    }
  }, [unlocked])

  if (!unlocked) {
    return (
      <main className="grid min-h-screen place-items-center bg-navy px-5 py-16 text-white">
        <form
          className="w-full max-w-md rounded-3xl bg-paper p-7 text-ink shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]"
          onSubmit={async (event) => {
            event.preventDefault()
            const result = await unlockAdmin(password)
            if (!result.ok) {
              setNotice(result.error)
              return
            }
            setUnlocked(true)
            setNotice("")
          }}
        >
          <p className="font-hand text-3xl leading-none text-lagoon">Admin</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Manage the site</h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">Enter the admin password to edit the portfolio and read new messages.</p>
          <label htmlFor="admin-password" className="mt-6 block text-sm font-medium">
            Password
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-3 outline-none focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/25"
              autoComplete="current-password"
              required
            />
          </label>
          {notice && <p className="mt-3 text-sm text-mist">{notice}</p>}
          <button type="submit" className={cn(buttonDark, "mt-5 w-full")}>
            Continue
          </button>
        </form>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-ink lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="px-5 pb-3 pt-6">
          <p className="font-hand text-3xl leading-none text-lagoon-bright">Ashwin</p>
          <p className="mt-1 text-sm text-white/70">Portfolio admin</p>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-4 lg:block lg:flex-1 lg:space-y-1 lg:overflow-visible lg:px-3" aria-label="Admin sections">
          {nav.map((item) => {
            const active = section === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={cn(
                  "flex shrink-0 items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm font-medium lg:w-full",
                  focusRing,
                  "focus-visible:outline-white",
                  active ? "bg-white text-navy" : "text-white/80 hover:bg-white/10",
                )}
              >
                {item.label}
                {item.id === "inbox" && unread > 0 && (
                  <span className={cn("ml-3 inline-flex min-w-6 items-center justify-center rounded-full px-1.5 text-xs", active ? "bg-lagoon text-white" : "bg-lagoon-bright text-navy")}>
                    {unread}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
        <div className="hidden px-5 py-5 lg:block">
          <Link href="/" className="text-sm text-white/75 underline-offset-4 hover:text-white hover:underline">
            View site
          </Link>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">{titles[section]}</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
              {section === "inbox" ? "What people sent you" : "Edit what the site shows"}
            </h1>
          </div>
          <Link href="/" className="text-sm font-medium text-navy underline-offset-4 hover:underline lg:hidden">
            View site
          </Link>
        </header>

        {!passwordRequired && (
          <p className="mt-4 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-mist">
            Admin is open because ADMIN_PASSWORD is not set. Set one before publishing this page.
          </p>
        )}
        {notice && <p className="mt-4 rounded-2xl bg-lagoon-soft px-4 py-3 text-sm text-navy">{notice}</p>}
        {flag && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-navy px-5 py-4 text-white">
            <p>
              <span className="font-hand text-2xl text-lagoon-bright">New</span>
              <span className="ml-2 text-sm">Message from {flag.name}</span>
            </p>
            <div className="flex gap-2">
              <button type="button" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-navy" onClick={() => { setSection("inbox"); setFlag(null) }}>
                Open inbox
              </button>
              <button type="button" className="rounded-full px-3 py-2 text-sm text-white/80" onClick={() => setFlag(null)}>
                Dismiss
              </button>
            </div>
          </div>
        )}

        <div className="mt-6">
          {section === "inbox" && <InboxPanel messages={messages} error={inboxError} onChange={() => reloadMessages.current()} />}
          {section === "images" && <ImagesPanel key={`images-${revision}`} copy={copy} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshSite() }} />}
          {section === "about" && <AboutPanel key={revision} about={about} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshSite() }} />}
          {section === "journey" && (
            <JourneyPanel
              key={`journey-${revision}`}
              topics={journeyTopics}
              experience={experience}
              onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshSite() }}
              onWorkSaved={(message, ok = true) => { setNotice(message); if (ok) refreshWork() }}
            />
          )}
          {section === "places" && <PlacesPanel key={revision} places={places} copy={copy} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshSite() }} />}
          {section === "notes" && <NotesPanel key={`notes-${revision}`} notes={notes} copy={copy} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshSite() }} />}
          {section === "experience" && <ExperiencePanel experience={experience} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshWork() }} />}
          {section === "projects" && <ProjectsPanel projects={projects} onSaved={(message, ok = true) => { setNotice(message); if (ok) refreshWork() }} />}
        </div>
      </main>
    </div>
  )
}
