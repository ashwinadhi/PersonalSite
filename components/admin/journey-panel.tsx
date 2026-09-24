"use client"

import { useState } from "react"
import { saveJourneyTopics } from "@/app/site-actions"
import { Area, Field, Panel } from "@/components/admin/fields"
import { ExperiencePanel } from "@/components/admin/work-panels"
import { buttonDark } from "@/components/site/ui"
import type { TimelineEntry } from "@/lib/portfolio"
import type { JourneyTopicContent } from "@/lib/site-records"

export function JourneyPanel({
  topics,
  experience,
  onSaved,
  onWorkSaved,
}: {
  topics: JourneyTopicContent[]
  experience: TimelineEntry[]
  onSaved: (message: string, ok?: boolean) => void
  onWorkSaved: (message: string, ok?: boolean) => void
}) {
  const [form, setForm] = useState(topics)
  const [busy, setBusy] = useState(false)

  return (
    <div className="space-y-8">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setBusy(true)
          saveJourneyTopics(form)
            .then(() => onSaved("Journey timeline updated."))
            .catch((error) => onSaved(error instanceof Error ? error.message : "Could not save the journey timeline.", false))
            .finally(() => setBusy(false))
        }}
      >
        <Panel
          title="Professional Timeline"
          text="These are the tabs on the QA Journey page. Overview is the Professional Timeline visitors see first. The roles below are the jobs listed on that timeline."
        >
          <div className="space-y-6">
            {form.map((topic, index) => (
              <div key={topic.id} className="space-y-3 rounded-2xl border border-line p-4">
                <Field
                  label="Tab name"
                  id={`journey-label-${topic.id}`}
                  value={topic.label}
                  onChange={(label) => setForm(form.map((item, itemIndex) => (itemIndex === index ? { ...item, label } : item)))}
                />
                <Field
                  label="Heading"
                  id={`journey-title-${topic.id}`}
                  value={topic.title}
                  onChange={(title) => setForm(form.map((item, itemIndex) => (itemIndex === index ? { ...item, title } : item)))}
                />
                <Area
                  label="Description"
                  id={`journey-body-${topic.id}`}
                  value={topic.body}
                  onChange={(body) => setForm(form.map((item, itemIndex) => (itemIndex === index ? { ...item, body } : item)))}
                  rows={5}
                />
              </div>
            ))}
          </div>
          <button type="submit" className={buttonDark} disabled={busy}>
            Save timeline text
          </button>
        </Panel>
      </form>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Roles on the timeline</h2>
        <p className="mt-1 mb-5 text-sm text-mist">Each role appears under the topics you tick. Overview shows every role marked Overview.</p>
        <ExperiencePanel experience={experience} onSaved={onWorkSaved} />
      </div>
    </div>
  )
}
