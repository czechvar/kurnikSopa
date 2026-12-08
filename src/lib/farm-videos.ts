import { focalPosition, getMediaUrl, populatedMedia } from '@/lib/media'

/** Most Farm Videos a product page shows; the admin allows no more either. */
export const MAX_FARM_VIDEOS = 3

type PosterLike = NonNullable<Parameters<typeof getMediaUrl>[0]> & {
  focalX?: number | null
  focalY?: number | null
}

type VideoLike = {
  id: number | string
  title?: string | null
  url?: string | null
  filename?: string | null
  poster?: PosterLike | number | string | null
  width?: number | null
  height?: number | null
}

/** One Farm Video as the product page shows it: a poster to click and a clip to play. */
export type FarmVideo = {
  id: number | string
  src: string
  posterSrc: string
  /** CSS object-position keeping the poster's focal point in the 16:9 crop. */
  posterPosition: string
  title: string
  orientation: 'portrait' | 'landscape'
}

function videoUrl(video: VideoLike): string | null {
  if (video.url) return video.url
  if (video.filename) return `/api/videos/file/${video.filename}`
  return null
}

/**
 * The Farm Videos of a product, read in the visitor's locale with posters
 * populated, in the order set in the admin. Leaves out anything that would
 * show a broken thumbnail or an unlabelled player: an id read without depth,
 * a clip whose file is gone, a missing poster or a missing title.
 */
export function farmVideos(
  values: ReadonlyArray<VideoLike | number | string | null | undefined> | null | undefined,
): FarmVideo[] {
  const shown: FarmVideo[] = []
  for (const value of values ?? []) {
    if (shown.length === MAX_FARM_VIDEOS) break
    if (!value || typeof value !== 'object') continue
    const src = videoUrl(value)
    const poster = populatedMedia(value.poster)
    const posterSrc = getMediaUrl(poster)
    const title = value.title?.trim()
    if (!src || !posterSrc || !title) continue
    shown.push({
      id: value.id,
      src,
      posterSrc,
      posterPosition: focalPosition(poster),
      title,
      orientation: value.width && value.height && value.height > value.width ? 'portrait' : 'landscape',
    })
  }
  return shown
}
