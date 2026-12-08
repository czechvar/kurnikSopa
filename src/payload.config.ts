import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { resendAdapter } from '@payloadcms/email-resend'
import { s3Storage } from '@payloadcms/storage-s3'
import { cs } from '@payloadcms/translations/languages/cs'
import { en } from '@payloadcms/translations/languages/en'
import { clientUploadsEnabled } from '@/lib/uploads'
import { batchTranslations } from '@/lib/batches/messages'
import sharp from 'sharp'

import { Users } from '@/collections/Users'
import { Carts } from '@/collections/Carts'
import { Media } from '@/collections/Media'
import { Videos } from '@/collections/Videos'
import { Products } from '@/collections/Products'
import { ProductCategories } from '@/collections/ProductCategories'
import { Events } from '@/collections/Events'
import { EventRegistrations } from '@/collections/EventRegistrations'
import { Orders } from '@/collections/Orders'
import { PickupPoints } from '@/collections/PickupPoints'
import { Batches } from '@/collections/Batches'
import { Pages } from '@/collections/Pages'
import { Posts } from '@/collections/Posts'
import { PostCategories } from '@/collections/PostCategories'
import { Authors } from '@/collections/Authors'

import { SiteSettings } from '@/globals/SiteSettings'
import { Navigation } from '@/globals/Navigation'
import { Footer } from '@/globals/Footer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    // Czech order and a 24-hour clock everywhere in the admin. Payload's
    // default reads "října 25. 2026, 1:37 odp." in Czech.
    dateFormat: 'd. M. yyyy H:mm',
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  collections: [
    Users,
    Carts,
    Media,
    Videos,
    Products,
    ProductCategories,
    Events,
    EventRegistrations,
    Orders,
    PickupPoints,
    Batches,
    Pages,
    Posts,
    PostCategories,
    Authors,
  ],

  globals: [
    SiteSettings,
    Navigation,
    Footer,
  ],

  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        defaultFromAddress: process.env.EMAIL_FROM ?? 'info@kurnik-sopa.cz',
        defaultFromName: 'Kurník Šopa',
        apiKey: process.env.RESEND_API_KEY,
      })
    : undefined,

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || '',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),

  // Admin UI language. Czech first because the farm's editor works in the
  // admin directly; each user can switch under Account → Language.
  i18n: {
    supportedLanguages: { cs, en },
    fallbackLanguage: 'cs',
    // Our own admin messages (read through `req.t`), on top of Payload's.
    translations: batchTranslations,
  },

  localization: {
    locales: [
      {
        label: 'Čeština',
        code: 'cs',
      },
      {
        label: 'English',
        code: 'en',
      },
    ],
    defaultLocale: 'cs',
    fallback: true,
  },

  plugins: [
    s3Storage({
      collections: {
        media: { prefix: 'media' },
        videos: { prefix: 'videos' },
      },
      bucket: process.env.S3_BUCKET || '',
      // Without a bucket, files go to local disk: the test suite and a local
      // run with S3_BUCKET blanked. A deployment without one fails either way
      // (see CLAUDE.md, Deployment Notes).
      enabled: Boolean(process.env.S3_BUCKET),
      clientUploads: clientUploadsEnabled(),
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'auto',
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
        forcePathStyle: true,
      },
    }),
  ],

  sharp,
})
