import { describe, expect, it } from 'vitest'
import type { Field } from 'payload'
import { Media } from '@/collections/Media'
import { Products } from '@/collections/Products'
import { Videos } from '@/collections/Videos'
import { MAX_FARM_VIDEOS } from '@/lib/farm-videos'

type Described = { admin?: { description?: { cs?: string; en?: string } } }

function field(fields: Field[], name: string): Field & Record<string, unknown> {
  const flat = fields.flatMap((f) => (f.type === 'row' ? f.fields : [f]))
  const found = flat.find((f) => 'name' in f && f.name === name)
  expect(found, `${name} exists`).toBeDefined()
  return found as Field & Record<string, unknown>
}

// ADR 0003: photos and Farm Videos live in separate collections, so a photo
// field can never be given a video.
describe('Farm Video collections', () => {
  it('the media library still takes images only', () => {
    expect(Media.upload && typeof Media.upload === 'object' ? Media.upload.mimeTypes : null).toEqual(['image/*'])
  })

  it('videos take MP4 only', () => {
    expect(Videos.upload && typeof Videos.upload === 'object' ? Videos.upload.mimeTypes : null).toEqual(['video/mp4'])
  })

  it('a video needs a title in each language', () => {
    const title = field(Videos.fields, 'title')
    expect(title.localized).toBe(true)
    expect(title.required).toBe(true)
  })

  it('a video needs a poster from the media library', () => {
    const poster = field(Videos.fields, 'poster')
    expect(poster.type).toBe('upload')
    expect(poster.relationTo).toBe('media')
    expect(poster.required).toBe(true)
  })

  it('a video records its size, so portrait clips can play tall', () => {
    expect(field(Videos.fields, 'width').type).toBe('number')
    expect(field(Videos.fields, 'height').type).toBe('number')
  })
})

describe('product videos field', () => {
  const videos = field(Products.fields, 'videos')

  it('picks up to three Farm Videos, in order', () => {
    expect(videos.type).toBe('upload')
    expect(videos.relationTo).toBe('videos')
    expect(videos.hasMany).toBe(true)
    expect(videos.maxRows).toBe(MAX_FARM_VIDEOS)
    expect(videos.localized).toBeFalsy()
  })

  it('tells the farm in Czech where the videos show', () => {
    const description = (videos as Described).admin?.description
    expect(description?.cs).toMatch(/stránce produktu/)
    expect(description?.en).toBeTruthy()
  })
})
