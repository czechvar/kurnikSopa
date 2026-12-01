import type { Media } from '@/payload-types'
import { Illustration, type IllustrationName } from '@/components/illustrations/Illustration'
import { Photo } from './Photo'

type Props = {
  photo: Media | null
  /** Drawn instead when there is no photo. */
  fallback: IllustrationName
  sizes: string
  shape?: 'egg' | 'egg-alt'
  className?: string
}

/** A farm photo in an egg-shaped crop, with a second egg peeking out behind it. */
export function EggPhoto({ photo, fallback, sizes, shape = 'egg', className = '' }: Props) {
  const crop = shape === 'egg' ? 'shape-egg' : 'shape-egg-alt'
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className={`absolute -top-4 left-[-3%] h-3/5 w-3/5 ${shape === 'egg' ? 'shape-egg-alt bg-accent' : 'shape-egg bg-ink'}`}
      />
      <div className={`relative aspect-[10/9] overflow-hidden bg-panel-sage ${crop}`}>
        {photo ? (
          <Photo media={photo} sizes={sizes} />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Illustration name={fallback} className="h-2/5 w-2/5 text-ink" />
          </div>
        )}
      </div>
    </div>
  )
}
