"use client"

import type React from "react"
import { useEffect, useLayoutEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { submitContactMessage } from "./contact"
import { AboutSection } from "@/components/site/about-section"
import { ContactSection } from "@/components/site/contact-section"
import { HeroSection } from "@/components/site/hero-section"
import { NotesSection } from "@/components/site/notes-section"
import { ProjectsSection } from "@/components/site/projects-section"
import { QaJourney } from "@/components/site/qa-journey"
import { SiteNav } from "@/components/site/site-nav"
import { TravelSection } from "@/components/site/travel-section"
import { ensurePortfolioSeeded, readPortfolio } from "@/app/portfolio-actions"
import { readJourneyTopics, readSiteContent } from "@/app/site-actions"
import type { ProjectEntry, TimelineEntry } from "@/lib/portfolio"
import { defaultAbout, defaultCopy, defaultJourneyTopics, defaultNotes, defaultPlaces, type AboutContent, type JourneyTopicContent, type NoteEntry, type PlaceEntry, type SiteCopy } from "@/lib/site-records"
import { navItems, type JourneyTopicId, type SectionId } from "@/lib/site-content"

const sectionIds = new Set<string>(navItems.map((item) => item.id))

function sectionFromLocation(): SectionId {
  const id = window.location.hash.replace("#", "")
  return sectionIds.has(id) ? (id as SectionId) : "hero"
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero")
  const [journeyTopic, setJourneyTopic] = useState<JourneyTopicId>("overview")
  const [experience, setExperience] = useState<TimelineEntry[]>([])
  const [projects, setProjects] = useState<ProjectEntry[]>([])
  const [about, setAbout] = useState<AboutContent>(defaultAbout)
  const [copy, setCopy] = useState<SiteCopy>(defaultCopy)
  const [places, setPlaces] = useState<PlaceEntry[]>(defaultPlaces.map((place) => ({ ...place, id: `local-${place.order}` })))
  const [notes, setNotes] = useState<NoteEntry[]>(defaultNotes.map((note) => ({ ...note, id: `local-${note.order}` })))
  const [journeyTopics, setJourneyTopics] = useState<JourneyTopicContent[]>(defaultJourneyTopics)
  const [contentStatus, setContentStatus] = useState<"loading" | "ready" | "error">("loading")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill out all fields")
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitContactMessage(formData)

      if (!result.success) {
        toast.error(result.error)
        return
      }

      setFormData({
        name: "",
        email: "",
        message: "",
      })

      toast.success("Message sent successfully!")
    } catch (error) {
      console.error("Error sending message: ", error)
      toast.error("Failed to send message. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    let cancelled = false

    Promise.all([
      ensurePortfolioSeeded()
        .catch((error) => {
          console.error("Portfolio seed failed:", error)
        })
        .then(() => (cancelled ? null : readPortfolio())),
      readSiteContent(),
      readJourneyTopics(),
    ])
      .then(([data, site, journey]) => {
        if (cancelled) return
        if (journey.ok && journey.topics.length) setJourneyTopics(journey.topics)
        if (site.ok) {
          setAbout(site.about)
          setCopy(site.copy)
          setPlaces(site.places)
          setNotes(site.notes)
        }
        if (!data || !data.ok) {
          setContentStatus("error")
          return
        }
        setExperience(data.experience)
        setProjects(data.projects)
        setContentStatus("ready")
      })
      .catch((error) => {
        console.error("Portfolio load failed:", error)
        if (!cancelled) setContentStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [])

  useLayoutEffect(() => {
    const sync = () => setActiveSection(sectionFromLocation())
    sync()
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [])

  const showSection = (id: SectionId) => {
    setActiveSection(id)
    const nextUrl = id === "hero" ? `${window.location.pathname}${window.location.search}` : `${window.location.pathname}${window.location.search}#${id}`
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
    if (currentUrl !== nextUrl) window.history.pushState(null, "", nextUrl)
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  const openJourney = (topic: JourneyTopicId) => {
    setJourneyTopic(topic)
    showSection("journey")
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav activeSection={activeSection} logo={copy.logoImage} onNavigate={showSection} />
      <main className="pt-16">
        {activeSection === "hero" && (
          <HeroSection image={copy.heroImage} onExploreJourney={() => openJourney("overview")} onViewTravel={() => showSection("travel")} />
        )}
        {activeSection === "about" && <AboutSection about={about} />}
        {activeSection === "journey" && (
          <QaJourney
            topic={journeyTopic}
            onTopicChange={setJourneyTopic}
            onOpenTopic={(topic) => openJourney(topic)}
            timeline={experience}
            projects={projects}
            status={contentStatus}
            image={copy.journeyImage}
            topics={journeyTopics}
          />
        )}
        {activeSection === "projects" && <ProjectsSection projects={projects} status={contentStatus} />}
        {activeSection === "travel" && <TravelSection places={places} copy={copy} />}
        {activeSection === "notes" && <NotesSection notes={notes} copy={copy} onOpenTopic={(topic) => openJourney(topic)} />}
        {activeSection === "contact" && (
          <ContactSection
            formData={formData}
            isSubmitting={isSubmitting}
            onChange={(field, value) => setFormData((current) => ({ ...current, [field]: value }))}
            onSubmit={handleSubmitMessage}
            onNavigate={showSection}
            image={copy.contactImage}
          />
        )}
      </main>
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  )
}
