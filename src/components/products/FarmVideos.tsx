'use client'

import Image from 'next/image'
import { useEffect, useId, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import type { FarmVideo } from '@/lib/farm-videos'

type Props = {
  videos: FarmVideo[]
  className?: string
}

/**
 * Farm Videos under a product's order buttons: poster thumbnails that open the
 * clip in a modal player. Nothing loads but the posters until a visitor clicks.
 */
export function FarmVideos({ videos, className = '' }: Props) {
  const t = useTranslations('products.videos')
  const headingId = useId()
  const [active, setActive] = useState<FarmVideo | null>(null)
  const triggers = useRef(new Map<FarmVideo['id'], HTMLButtonElement>())

  if (videos.length === 0) return null

  return (
    <section aria-labelledby={headingId} className={className}>
      <h2 id={headingId} className="mb-4 font-heading text-2xl text-ink">
        {t('heading')}
      </h2>
      {/* 3 across while the column is full width (sm) and wide (lg); 2 while it is half of a tablet. */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              ref={(el) => {
                if (el) triggers.current.set(video.id, el)
                else triggers.current.delete(video.id)
              }}
              onClick={() => setActive(video)}
              aria-label={t('play', { title: video.title })}
              className="group block w-full text-left focus-visible:outline-none"
            >
              <span className="relative block aspect-video overflow-hidden rounded-2xl bg-panel-sage ring-offset-2 ring-offset-ground group-focus-visible:ring-4 group-focus-visible:ring-ink">
                <Image
                  src={video.posterSrc}
                  // Decorative: the button's aria-label already names the clip.
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 180px, (min-width: 768px) 170px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  style={{ objectPosition: video.posterPosition }}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink-deep/10 transition-colors group-hover:bg-ink-deep/25">
                  <PlayIcon />
                </span>
              </span>
              <span className="mt-2 block text-sm leading-snug text-ink">{video.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <VideoModal
        video={active}
        closeLabel={t('close')}
        onClosed={() => {
          const trigger = active ? triggers.current.get(active.id) : undefined
          setActive(null)
          trigger?.focus()
        }}
      />
    </section>
  )
}

type ModalProps = {
  video: FarmVideo | null
  closeLabel: string
  /** Called once the dialog has shut, by Esc, the close button or a click outside. */
  onClosed: () => void
}

/**
 * A modal player for one clip. Built on <dialog> so the browser traps focus and
 * handles Esc. Portrait clips play tall, landscape ones wide. Reusable by any
 * page that shows Farm Videos.
 */
export function VideoModal({ video, closeLabel, onClosed }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const titleId = useId()

  useEffect(() => {
    const el = dialog.current
    if (video && el && !el.open) el.showModal()
  }, [video])

  const close = () => dialog.current?.close()

  return (
    <dialog
      ref={dialog}
      aria-labelledby={video ? titleId : undefined}
      onClose={() => {
        player.current?.pause()
        onClosed()
      }}
      // A click on the dialog element itself, not on anything inside it, is a click on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink-deep/90"
    >
      {video && (
        <figure className="relative">
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-ground text-ink-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent"
          >
            <CloseIcon />
          </button>
          <video
            ref={player}
            key={video.src}
            src={video.src}
            poster={video.posterSrc}
            controls
            muted
            autoPlay
            playsInline
            className={
              video.orientation === 'portrait'
                ? 'block h-[80vh] max-w-[92vw] rounded-2xl bg-ink-deep'
                : 'block max-h-[80vh] w-[min(92vw,64rem)] rounded-2xl bg-ink-deep'
            }
          />
          <figcaption id={titleId} className="mt-3 text-center text-base text-ground">
            {video.title}
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}

function PlayIcon() {
  return (
    <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink-deep shadow-lg transition-transform group-hover:scale-110">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor">
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
      </svg>
    </span>
  )
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}
