import { markAllMessagesRead, markMessageRead } from "@/app/site-actions"
import type { InboxMessage } from "@/lib/site-records"
import { buttonDark, buttonLine, focusRing } from "@/components/site/ui"
import { cn } from "@/lib/utils"

function when(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date)
}

export function InboxPanel({
  messages,
  error,
  onChange,
}: {
  messages: InboxMessage[]
  error: string
  onChange: () => void
}) {
  const unread = messages.filter((message) => !message.isRead).length

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <article className="rounded-3xl bg-navy p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lagoon-bright">Unread</p>
          <p className="mt-2 font-hand text-5xl leading-none">{unread}</p>
        </article>
        <article className="rounded-3xl border border-line bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">Messages</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight">{messages.length}</p>
        </article>
        <article className="rounded-3xl border border-line bg-white p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-lagoon">
            <span className="h-2 w-2 animate-pulse rounded-full bg-lagoon" aria-hidden="true" />
            Live
          </p>
          <p className="mt-3 text-sm leading-relaxed text-mist">New messages appear here as soon as someone sends one.</p>
        </article>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Inbox</h2>
        {unread > 0 && (
          <button
            type="button"
            className={buttonLine}
            onClick={() => {
              markAllMessagesRead()
                .then(onChange)
                .catch(() => undefined)
            }}
          >
            Mark all read
          </button>
        )}
      </div>

      {error && <p className="rounded-2xl border border-line bg-white px-4 py-3 text-sm text-mist">{error}</p>}

      <ul className="space-y-3">
        {messages.map((message) => (
          <li
            key={message.id}
            className={cn(
              "rounded-3xl border bg-white p-5",
              message.isRead ? "border-line" : "border-lagoon shadow-[0_16px_40px_-28px_rgba(12,100,120,0.8)]",
            )}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="flex flex-wrap items-center gap-2">
                  {!message.isRead && (
                    <span className="rounded-full bg-lagoon px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      New
                    </span>
                  )}
                  <span className="font-semibold">{message.name}</span>
                </p>
                <a href={`mailto:${message.email}`} className={cn("text-sm text-lagoon", focusRing)}>
                  {message.email}
                </a>
              </div>
              <time className="text-xs text-mist" dateTime={message.createdAt}>
                {when(message.createdAt)}
              </time>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink/85">{message.message}</p>
            <button
              type="button"
              className={cn(message.isRead ? buttonLine : buttonDark, "mt-4 h-10")}
              onClick={() => {
                markMessageRead(message.id, !message.isRead)
                  .then(onChange)
                  .catch(() => undefined)
              }}
            >
              {message.isRead ? "Mark unread" : "Mark read"}
            </button>
          </li>
        ))}
        {messages.length === 0 && !error && <li className="text-sm text-mist">No messages yet.</li>}
      </ul>
    </div>
  )
}
