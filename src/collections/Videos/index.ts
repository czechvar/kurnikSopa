import type { CollectionConfig } from 'payload'
import { isAdminOrEditor, publicRead } from '../access'

/**
 * Farm Videos: short clips played on request on product pages. Kept apart from
 * the Media library so a photo field can never be given a video (ADR 0003).
 * Clips arrive already compressed; the site never converts them.
 */
export const Videos: CollectionConfig = {
  slug: 'videos',
  labels: {
    singular: { cs: 'Video', en: 'Video' },
    plural: { cs: 'Videa', en: 'Videos' },
  },
  access: {
    read: publicRead,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  upload: {
    mimeTypes: ['video/mp4'],
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'filename', 'filesize', 'createdAt'],
    hidden: ({ user }) => user?.role !== 'admin' && user?.role !== 'editor',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: { cs: 'Název videa', en: 'Title' },
      localized: true,
      required: true,
      admin: {
        description: {
          cs: 'Krátce, co je ve videu, např. „Husy s housaty na pastvě“. Zobrazí se pod náhledem a přečte ho čtečka.',
          en: 'Briefly what the video shows, e.g. “Geese with goslings on pasture”. Shown under the thumbnail and read by screen readers.',
        },
      },
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: { cs: 'Náhledová fotka', en: 'Poster' },
      admin: {
        description: {
          cs: 'Fotka, na kterou se na stránce klikne. Ideálně snímek z videa, na kterém jsou vidět zvířata.',
          en: 'The still visitors click on. Ideally a frame from the video that shows the animals.',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'width',
          type: 'number',
          min: 1,
          label: { cs: 'Šířka (px)', en: 'Width (px)' },
        },
        {
          name: 'height',
          type: 'number',
          min: 1,
          label: { cs: 'Výška (px)', en: 'Height (px)' },
        },
      ],
    },
  ],
}
