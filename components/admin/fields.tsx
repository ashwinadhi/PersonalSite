import type { ReactNode } from "react"
import { journeyTopics, type JourneyTopicId } from "@/lib/site-content"
import { cn } from "@/lib/utils"

export const fieldClass =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-base text-ink outline-none focus-visible:border-lagoon focus-visible:ring-2 focus-visible:ring-lagoon/25"

export function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  hint,
  required,
  type = "text",
}: {
  label: string
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  hint?: string
  required?: boolean
  type?: string
}) {
  return (
    <label className="block text-sm font-medium" htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldClass, "mt-1.5")}
      />
      {hint && <span className="mt-1 block text-xs font-normal text-mist">{hint}</span>}
    </label>
  )
}

export function Area({
  label,
  id,
  value,
  onChange,
  hint,
  rows = 4,
}: {
  label: string
  id: string
  value: string
  onChange: (value: string) => void
  hint?: string
  rows?: number
}) {
  return (
    <label className="block text-sm font-medium" htmlFor={id}>
      {label}
      <textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} className={cn(fieldClass, "mt-1.5 resize-y")} />
      {hint && <span className="mt-1 block text-xs font-normal text-mist">{hint}</span>}
    </label>
  )
}

export function TopicPicker({ selected, onToggle }: { selected: JourneyTopicId[]; onToggle: (topic: JourneyTopicId) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">Show under</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {journeyTopics.map((topic) => {
          const active = selected.includes(topic.id)
          return (
            <label
              key={topic.id}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm",
                active ? "border-lagoon bg-lagoon-soft text-lagoon" : "border-line",
              )}
            >
              <input type="checkbox" checked={active} onChange={() => onToggle(topic.id)} className="accent-[#0C6478]" />
              {topic.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Panel({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-5 shadow-[0_18px_50px_-36px_rgba(14,28,47,0.45)] sm:p-6">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {text && <p className="mt-1 text-sm leading-relaxed text-mist">{text}</p>}
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  )
}
