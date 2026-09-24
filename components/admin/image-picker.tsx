"use client"

import { useEffect, useState } from "react"
import { listPortfolioImages, uploadPortfolioImage, type StoredImage } from "@/app/image-actions"
import { focusRing } from "@/components/site/ui"
import { cn } from "@/lib/utils"

export function ImagePicker({
  label,
  value,
  onChange,
  maxMb = 5,
}: {
  label: string
  value: string
  onChange: (url: string) => void
  maxMb?: number
}) {
  const [images, setImages] = useState<StoredImage[]>([])
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  const refresh = () => {
    listPortfolioImages()
      .then((result) => {
        if (!result.ok) {
          setError(result.error)
          return
        }
        setError("")
        setImages(result.images)
      })
      .catch(() => setError("Could not load images."))
  }

  useEffect(() => {
    refresh()
  }, [])

  return (
    <div>
      <p className="text-sm font-medium">{label}</p>
      {maxMb > 5 && <p className="mt-1 text-xs text-mist">Up to {maxMb} MB.</p>}
      {value && (
        <img src={value} alt="" className="mt-2 h-36 w-full rounded-2xl object-cover ring-1 ring-black/5" />
      )}
      <label className={cn("mt-3 inline-flex h-10 cursor-pointer items-center rounded-full bg-navy px-4 text-sm font-medium text-white", focusRing, busy && "opacity-60")}>
        {busy ? "Uploading…" : "Choose image"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          disabled={busy}
          onChange={(event) => {
            const file = event.target.files?.[0]
            event.target.value = ""
            if (!file) return
            if (file.size > maxMb * 1024 * 1024) {
              setError(`Use an image smaller than ${maxMb} MB.`)
              return
            }
            const body = new FormData()
            body.set("file", file)
            body.set("maxMb", String(maxMb))
            setBusy(true)
            setError("")
            uploadPortfolioImage(body)
              .then((result) => {
                if (!result.ok) {
                  setError(result.error)
                  return
                }
                onChange(result.url)
                refresh()
              })
              .catch(() => setError("Could not upload that image."))
              .finally(() => setBusy(false))
          }}
        />
      </label>
      {error && <p className="mt-2 text-xs text-mist">{error}</p>}
      {images.length > 0 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {images.map((image) => {
            const selected = value === image.url
            return (
              <button
                key={image.name}
                type="button"
                onClick={() => onChange(image.url)}
                className={cn("overflow-hidden rounded-xl ring-2 ring-transparent", focusRing, selected && "ring-lagoon")}
                aria-label={`Use ${image.name}`}
                aria-pressed={selected}
              >
                <img src={image.url} alt="" className="h-16 w-full object-cover" />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
