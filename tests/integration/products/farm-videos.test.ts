import { readFileSync } from 'node:fs'
import path from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import type { Media, User, Video } from '@/payload-types'
import { getTestPayload } from '../../helpers/payload'
import { createTestProduct, createTestUser } from '../../helpers/factories'
import { resetDb } from '../../setup/reset-db'
import { farmVideos } from '@/lib/farm-videos'

const fixtures = path.resolve(process.cwd(), 'tests/fixtures')

function file(name: string, mimetype: string) {
  const data = readFileSync(path.join(fixtures, name))
  return { data, mimetype, name, size: data.length }
}

let counter = 0

async function createPoster(payload: Payload): Promise<Media> {
  counter += 1
  return payload.create({
    collection: 'media',
    data: { alt: 'Husy na pastvě' },
    file: { ...file('poster.jpg', 'image/jpeg'), name: `poster-${counter}.jpg` },
  })
}

async function createVideo(
  payload: Payload,
  data: Partial<{ title: string; poster: number; width: number; height: number }> = {},
  options: { user?: User } = {},
): Promise<Video> {
  counter += 1
  const poster = data.poster ?? (await createPoster(payload)).id
  return payload.create({
    collection: 'videos',
    locale: 'cs',
    data: { title: `Husy ${counter}`, poster, width: 1280, height: 720, ...data },
    file: { ...file('farm-video.mp4', 'video/mp4'), name: `video-${counter}.mp4` },
    ...(options.user ? { user: options.user, overrideAccess: false } : {}),
  })
}

describe('Farm Videos', () => {
  beforeEach(async () => {
    await resetDb()
  })

  it('a product shows its videos, in order, with title and poster in the visitor’s language', async () => {
    const payload = await getTestPayload()
    const first = await createVideo(payload, { title: 'Husy s housaty' })
    await payload.update({ collection: 'videos', id: first.id, locale: 'en', data: { title: 'Geese with goslings' } })
    const second = await createVideo(payload, { title: 'Housata v odchovně', width: 720, height: 1280 })
    const product = await createTestProduct(payload)
    await payload.update({ collection: 'products', id: product.id, data: { videos: [second.id, first.id] } })

    for (const [locale, titles] of [
      ['cs', ['Housata v odchovně', 'Husy s housaty']],
      ['en', ['Housata v odchovně', 'Geese with goslings']],
    ] as const) {
      const read = await payload.findByID({ collection: 'products', id: product.id, depth: 2, locale })
      const shown = farmVideos(read.videos)
      expect(shown.map((v) => v.title)).toEqual(titles)
      expect(shown[0]?.orientation).toBe('portrait')
      expect(shown[0]?.src).toMatch(/\.mp4/)
      expect(shown[0]?.posterSrc).toBeTruthy()
    }
  })

  it('the same video can sit on several products', async () => {
    const payload = await getTestPayload()
    const video = await createVideo(payload)
    const eggs = await createTestProduct(payload)
    const hens = await createTestProduct(payload)
    await payload.update({ collection: 'products', id: eggs.id, data: { videos: [video.id] } })
    await payload.update({ collection: 'products', id: hens.id, data: { videos: [video.id] } })

    const read = await payload.findByID({ collection: 'products', id: hens.id, depth: 1 })
    expect(read.videos?.map((v) => (typeof v === 'object' ? v.id : v))).toEqual([video.id])
  })

  it('a product takes at most three videos', async () => {
    const payload = await getTestPayload()
    const product = await createTestProduct(payload)
    const ids = []
    for (let i = 0; i < 4; i++) ids.push((await createVideo(payload)).id)

    await expect(
      payload.update({ collection: 'products', id: product.id, data: { videos: ids } }),
    ).rejects.toThrow()
    await expect(
      payload.update({ collection: 'products', id: product.id, data: { videos: ids.slice(0, 3) } }),
    ).resolves.toMatchObject({ id: product.id })
  })

  it('a video needs a title and a poster', async () => {
    const payload = await getTestPayload()
    await expect(createVideo(payload, { title: '' })).rejects.toThrow()
    await expect(
      payload.create({
        collection: 'videos',
        locale: 'cs',
        data: { title: 'Bez náhledu' } as never,
        file: { ...file('farm-video.mp4', 'video/mp4'), name: 'no-poster.mp4' },
      }),
    ).rejects.toThrow()
  })

  it('only MP4 files are accepted', async () => {
    const payload = await getTestPayload()
    const poster = await createPoster(payload)
    await expect(
      payload.create({
        collection: 'videos',
        locale: 'cs',
        data: { title: 'Fotka místo videa', poster: poster.id },
        file: { ...file('poster.jpg', 'image/jpeg'), name: 'not-a-video.jpg' },
      }),
    ).rejects.toThrow()
  })

  it('anyone can read videos', async () => {
    const payload = await getTestPayload()
    await createVideo(payload)
    const result = await payload.find({ collection: 'videos', overrideAccess: false })
    expect(result.docs).toHaveLength(1)
  })

  it('editors can upload videos; customers and staff cannot', async () => {
    const payload = await getTestPayload()
    const editor = await createTestUser(payload, { role: 'editor' })
    const customer = await createTestUser(payload, { role: 'customer' })
    const staff = await createTestUser(payload, { role: 'staff' })
    const poster = (await createPoster(payload)).id

    await expect(createVideo(payload, { poster }, { user: editor })).resolves.toMatchObject({ title: expect.any(String) })
    await expect(createVideo(payload, { poster }, { user: customer })).rejects.toThrow()
    await expect(createVideo(payload, { poster }, { user: staff })).rejects.toThrow()
  })
})
