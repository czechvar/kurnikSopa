import type { CSSProperties } from 'react'
import type { Media } from '@/payload-types'
import { Photo } from './Photo'

type Props = {
  photos: Media[]
  /** Accessible name of the list, e.g. "Fotky z farmy". */
  label: string
  className?: string
}

/**
 * Farm photos. Phones get two across, and with an odd count the first one spans
 * the row. From tablets up the rows are justified: each photo keeps roughly its
 * own proportions and the row stretches to fill, so any number of photos fits.
 */
export function PhotoGallery({ photos, label, className = '' }: Props) {
  if (photos.length === 0) return null
  const leadSpans = photos.length % 2 === 1

  return (
    <ul
      aria-label={label}
      className={`grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 ${className}`}
    >
      {photos.map((photo, i) => {
        const wide = leadSpans && i === 0
        const ratio = photo.width && photo.height ? photo.width / photo.height : 4 / 3
        // Alternating widths keep the rows from lining up into a plain grid.
        const grow = ratio * (i % 3 === 1 ? 0.8 : 1)
        return (
          <li
            key={`${photo.id}-${i}`}
            style={{ '--grow': grow } as CSSProperties}
            className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-panel-sage sm:aspect-auto sm:h-52 sm:flex-[var(--grow)_1_calc(var(--grow)*11rem)] lg:h-60 lg:flex-[var(--grow)_1_calc(var(--grow)*13rem)] ${wide ? 'col-span-2' : ''}`}
          >
            <Photo media={photo} sizes={`(min-width: 1024px) 480px, (min-width: 640px) 50vw, ${wide ? '100vw' : '50vw'}`} />
          </li>
        )
      })}
    </ul>
  )
}
