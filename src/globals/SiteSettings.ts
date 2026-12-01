import type { GlobalConfig } from 'payload'
import { isAdmin } from '../collections/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: {
    read: isAdmin,
    update: isAdmin,
  },
  label: { cs: 'Nastavení webu', en: 'Site Settings' },
  admin: {
    hidden: ({ user }) => user?.role !== 'admin',
  },
  fields: [
    {
      name: 'farmName',
      type: 'text',
      defaultValue: 'Kurník & Šopa',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
      defaultValue: 'Regenerativní farma',
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text', defaultValue: '774801667' },
        { name: 'whatsapp', type: 'text' },
      ],
    },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', defaultValue: 'Č.p. 313' },
        { name: 'city', type: 'text', defaultValue: 'Křepice u Hustopečí' },
        { name: 'zip', type: 'text', defaultValue: '691 65' },
      ],
    },
    {
      name: 'notificationEmail',
      type: 'email',
      admin: {
        description: 'Kam chodí upozornění na nové objednávky (např. info@kurniksopa.cz)',
      },
    },
    {
      // Unused since the farm went cash-only (docs/adr/0001-cash-only-at-pickup.md).
      // Kept so a QR code at pickup can be switched on later without a migration.
      name: 'payment',
      type: 'group',
      label: { cs: 'Bankovní účet (nepoužívá se)', en: 'Bank account (unused)' },
      admin: {
        description: {
          cs: 'Web platby nepřijímá — zákazníci platí hotově při převzetí. Tato pole se zatím nikde nezobrazují.',
          en: 'The site takes no payments — customers pay cash at pickup. These fields are not shown anywhere yet.',
        },
      },
      fields: [
        { name: 'bankName', type: 'text' },
        { name: 'accountPrefix', type: 'text' },
        { name: 'accountNumber', type: 'text' },
        { name: 'bankCode', type: 'text' },
      ],
    },
    {
      name: 'openingHours',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'facebook', type: 'text' },
        { name: 'instagram', type: 'text' },
      ],
    },
    {
      name: 'owner',
      type: 'text',
      defaultValue: 'Antonín Wies',
    },
    {
      name: 'homepage',
      type: 'group',
      label: { cs: 'Fotky na úvodní stránce', en: 'Homepage photos' },
      fields: [
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          label: { cs: 'Hlavní fotka', en: 'Main photo' },
          admin: {
            description: {
              cs: 'Velká fotka pod nadpisem úvodní stránky a v záhlaví ostatních stránek. Ořízne se do širokého pruhu — co má zůstat vidět, nastavíte bodem zájmu v detailu fotky (Obrázky). Nejlepší je klidná krajina, přes fotku vede text. Bez fotky se ukáží kreslená pole.',
              en: 'Large photo behind the homepage heading and the headers of other pages. It is cropped into a wide band — set what must stay in view with the focal point on the photo (Media). A calm landscape works best, as text runs over it. Without a photo drawn fields show.',
            },
          },
        },
        {
          name: 'gallery',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          maxRows: 6,
          label: { cs: 'Fotky v sekci „Co chováme a pěstujeme“', en: 'Photos in “What we raise and grow”' },
          admin: {
            description: {
              cs: 'První fotka je ve vejci vedle postupu objednání, ostatní tvoří fotogalerii. Pořadí změníte přetažením. Bez fotek se galerie nezobrazí a ve vejci je kresba.',
              en: 'The first photo is the egg beside the ordering steps, the rest make the gallery. Drag to reorder. Without photos the gallery is hidden and the egg shows a drawing.',
            },
          },
        },
      ],
    },
  ],
}
