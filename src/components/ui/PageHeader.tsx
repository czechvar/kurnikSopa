import { Fragment, type ComponentProps } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { getSiteSettings } from '@/lib/site-settings'
import { populatedMedia } from '@/lib/media'
import type { Media } from '@/payload-types'
import { Backdrop } from './Backdrop'
import { Wave } from './Wave'

export type Crumb = { href: ComponentProps<typeof Link>['href']; label: string }

type Props = {
  eyebrow?: string
  title: string
  lead?: string
  /** Pages between home and this one. */
  crumbs?: Crumb[]
  /** Backdrop of this page; otherwise the main photo from Nastavení webu. */
  photo?: Media | null
  /** Shorter band, for cart, account and legal pages. */
  compact?: boolean
}

/**
 * Opening band of every inner page: title on a darkened farm photo, or on drawn
 * fields when no photo is set. The photo is a backdrop here, so its alt is empty.
 */
export async function PageHeader({ eyebrow, title, lead, crumbs = [], photo, compact = false }: Props) {
  const t = await getTranslations('nav')
  const settings = await getSiteSettings()
  const backdrop = photo ?? populatedMedia(settings.homepage?.heroImage)

  return (
    <header
      className={`on-dark relative isolate flex items-end px-5 text-ground md:px-6 ${
        compact ? 'min-h-40 pb-12 pt-12 md:min-h-48' : 'min-h-60 pb-14 pt-16 md:min-h-80 md:pb-20'
      }`}
    >
      <Backdrop photo={backdrop && { ...backdrop, alt: '' }} />
      <Wave edge="top" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow text-accent">{eyebrow}</p>}
          <h1 className={`leading-tight text-ground ${compact ? 'text-3xl md:text-4xl' : 'mt-1 text-4xl md:text-5xl'}`}>
            {title}
          </h1>
          {lead && <p className="mt-3 max-w-xl text-lg text-ground">{lead}</p>}
        </div>
        <nav aria-label={t('breadcrumbs')} className="shrink-0 text-sm font-semibold">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="underline-offset-4 hover:underline">
                {t('home')}
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <Fragment key={crumb.label}>
                <li aria-hidden="true" className="text-accent">/</li>
                <li>
                  <Link href={crumb.href} className="underline-offset-4 hover:underline">
                    {crumb.label}
                  </Link>
                </li>
              </Fragment>
            ))}
          </ol>
        </nav>
      </div>
      <Wave edge="bottom" />
    </header>
  )
}
