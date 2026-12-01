import type { Media } from '@/payload-types'
import { Hills } from './Doodles'
import { Photo } from './Photo'

type Props = {
  photo?: Media | null
  /** How the photo is darkened so white text stays readable on it. */
  shade?: 'photo-shade' | 'photo-shade-center'
}

/**
 * Dark full-bleed background of a `relative isolate` section: a shaded photo,
 * or drawn fields without one. It stops short of the section's top and bottom,
 * which the waves cover, so no dark hairline shows at fractional pixel ratios.
 */
export function Backdrop({ photo, shade = 'photo-shade' }: Props) {
  return (
    <div className="absolute inset-x-0 inset-y-0.5 -z-10 overflow-hidden bg-ink">
      {photo ? (
        <>
          <Photo media={photo} sizes="100vw" priority />
          <div aria-hidden="true" className={`absolute inset-0 ${shade}`} />
        </>
      ) : (
        <Hills className="absolute inset-0 h-full w-full" />
      )}
    </div>
  )
}
