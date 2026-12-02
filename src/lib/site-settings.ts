import { cache } from 'react'
import { getPayload } from '@/lib/payload'

/** Header, footer and page header all need these: one query per request. */
export const getSiteSettings = cache(async () => {
  const payload = await getPayload()
  return payload.findGlobal({ slug: 'site-settings' })
})
