import { describe, expect, it } from 'vitest'
import { farmVideos } from '@/lib/farm-videos'

const poster = { id: 7, alt: 'Husy na pastvě', url: '/api/media/file/husy.jpg', focalX: 30, focalY: 60 }

function video(id: number, overrides: Record<string, unknown> = {}) {
  return {
    id,
    title: `Video ${id}`,
    url: `/api/videos/file/video-${id}.mp4`,
    filename: `video-${id}.mp4`,
    poster,
    width: 1280,
    height: 720,
    ...overrides,
  }
}

describe('farmVideos', () => {
  it('turns populated videos into what the product page shows, in admin order', () => {
    expect(farmVideos([video(2), video(1)])).toEqual([
      {
        id: 2,
        src: '/api/videos/file/video-2.mp4',
        posterSrc: '/api/media/file/husy.jpg',
        posterPosition: '30% 60%',
        title: 'Video 2',
        orientation: 'landscape',
      },
      expect.objectContaining({ id: 1 }),
    ])
  })

  it('is empty for a product without videos', () => {
    expect(farmVideos(null)).toEqual([])
    expect(farmVideos(undefined)).toEqual([])
    expect(farmVideos([])).toEqual([])
  })

  it('drops ids read without depth', () => {
    expect(farmVideos([3, video(1)]).map((v) => v.id)).toEqual([1])
  })

  it('drops a video whose file is gone', () => {
    expect(farmVideos([video(1, { url: null, filename: null })])).toEqual([])
  })

  it('falls back to the file route when only the filename is known', () => {
    expect(farmVideos([video(1, { url: null })])[0]?.src).toBe('/api/videos/file/video-1.mp4')
  })

  it('drops a video whose poster is not populated or has no file', () => {
    expect(farmVideos([video(1, { poster: 7 })])).toEqual([])
    expect(farmVideos([video(1, { poster: { id: 7, alt: 'x', url: null, filename: null } })])).toEqual([])
  })

  it('drops a video without a title', () => {
    expect(farmVideos([video(1, { title: '' })])).toEqual([])
    expect(farmVideos([video(1, { title: null })])).toEqual([])
  })

  it('shows at most three', () => {
    expect(farmVideos([video(1), video(2), video(3), video(4)]).map((v) => v.id)).toEqual([1, 2, 3])
  })

  it('counts the cap after dropping incomplete videos', () => {
    expect(farmVideos([video(1, { title: '' }), video(2), video(3), video(4)]).map((v) => v.id)).toEqual([2, 3, 4])
  })

  it('is portrait only when the clip is taller than wide', () => {
    expect(farmVideos([video(1, { width: 720, height: 1280 })])[0]?.orientation).toBe('portrait')
    expect(farmVideos([video(1, { width: 720, height: 720 })])[0]?.orientation).toBe('landscape')
  })

  it('treats a clip of unknown size as landscape', () => {
    expect(farmVideos([video(1, { width: null, height: null })])[0]?.orientation).toBe('landscape')
  })

  it('crops the poster around its centre when no focal point is set', () => {
    expect(farmVideos([video(1, { poster: { ...poster, focalX: null, focalY: null } })])[0]?.posterPosition).toBe('50% 50%')
  })
})
