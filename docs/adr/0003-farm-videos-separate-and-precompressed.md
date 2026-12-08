---
status: accepted
date: 2026-12-08
---

# Farm videos are a separate collection, compressed before upload

The farm wants short clips of the animals on product pages. We keep them in their own
Videa collection instead of letting the Média library accept video, and the site never
converts video: every clip is compressed to a web-sized MP4 (about 720p H.264, a few MB)
before it is uploaded, and the admin refuses anything over 20 MB.

## Considered options

- Allow video in Média: one library to manage, but every photo field (product photos,
  homepage and About galleries, SEO images) would then offer videos, and those pages
  render through `next/image`, which cannot show one.
- Transcode on the server (a worker, Mux, Cloudflare Stream): accepts raw phone clips,
  but adds a paid or self-run service for a farm that uploads a handful of clips a year.
- Separate collection plus compression before upload (chosen): no new service, and a
  video can only be picked where a video is expected.

## Consequences

- Whoever uploads a clip has to compress it first; the 20 MB limit and its Czech error
  message are the guard, and the repo docs say how.
- Large uploads only work where uploads go straight from the browser to R2
  (`ENABLE_CLIENT_UPLOADS`). Server-path uploads, such as on `*.vercel.app` previews,
  stop at about 4.5 MB, so production must have client uploads on at cutover.
- If the farm ever posts video often or from phones directly, transcoding is the option
  to revisit, and this is the ADR to supersede.
