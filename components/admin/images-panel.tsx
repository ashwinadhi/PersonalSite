"use client"

import { useEffect, useState } from "react"
import { deletePortfolioImage, listPortfolioImages, type StoredImage } from "@/app/image-actions"
import { savePageImages } from "@/app/site-actions"
import { ImagePicker } from "@/components/admin/image-picker"
import { Panel } from "@/components/admin/fields"
import { buttonDark, focusRing } from "@/components/site/ui"
import type { SiteCopy } from "@/lib/site-records"
import { cn } from "@/lib/utils"

export function ImagesPanel({
  copy,
  onSaved,
}: {
  copy: SiteCopy
  onSaved: (message: string, ok?: boolean) => void
}) {
  const [images, setImages] = useState<StoredImage[]>([])
  const [error, setError] = useState("")
  const [pageImages, setPageImages] = useState({
    heroImage: copy.heroImage,
    contactImage: copy.contactImage,
    journeyImage: copy.journeyImage,
    logoImage: copy.logoImage,
  })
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
    <div className="space-y-6">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setBusy(true)
          savePageImages(pageImages)
            .then(() => onSaved("Page photos updated."))
            .catch((saveError) => onSaved(saveError instanceof Error ? saveError.message : "Could not save those photos.", false))
            .finally(() => setBusy(false))
        }}
      >
        <Panel title="Page photos" text="The navbar icon is the small mark beside your name. The other photos are the hero, the contact background, and the QA Journey picture.">
          <div className="grid gap-6 lg:grid-cols-4">
            <ImagePicker label="Navbar icon" value={pageImages.logoImage} onChange={(logoImage) => setPageImages({ ...pageImages, logoImage })} />
            <ImagePicker label="Hero" value={pageImages.heroImage} onChange={(heroImage) => setPageImages({ ...pageImages, heroImage })} />
            <ImagePicker label="Contact" value={pageImages.contactImage} onChange={(contactImage) => setPageImages({ ...pageImages, contactImage })} />
            <ImagePicker label="QA Journey" value={pageImages.journeyImage} onChange={(journeyImage) => setPageImages({ ...pageImages, journeyImage })} />
          </div>
          <button type="submit" className={buttonDark} disabled={busy}>
            Save page photos
          </button>
        </Panel>
      </form>

      <section className="rounded-3xl border border-line bg-white p-5 sm:p-6">
        <h2 className="text-2xl font-semibold tracking-tight">Library</h2>
        <p className="mt-1 text-sm text-mist">Every photo you upload in About, Places, Notes, or Projects is kept here. Choose one of those thumbnails in a section, or upload a new file there.</p>
        {error && <p className="mt-3 text-sm text-mist">{error}</p>}
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image) => (
            <li key={image.name} className="overflow-hidden rounded-2xl border border-line">
              <img src={image.url} alt="" className="h-32 w-full object-cover" />
              <button
                type="button"
                className={cn("w-full px-3 py-2 text-left text-sm text-mist", focusRing)}
                onClick={() => {
                  if (!window.confirm("Delete this image? Sections still using it will show a broken photo.")) return
                  deletePortfolioImage(image.name)
                    .then(() => {
                      refresh()
                      onSaved("Image deleted.", false)
                    })
                    .catch((deleteError) => onSaved(deleteError instanceof Error ? deleteError.message : "Could not delete that image.", false))
                }}
              >
                Delete
              </button>
            </li>
          ))}
          {images.length === 0 && !error && <li className="text-sm text-mist">No uploaded images yet.</li>}
        </ul>
      </section>
    </div>
  )
}
