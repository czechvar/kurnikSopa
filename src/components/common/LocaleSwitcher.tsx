'use client'

import { useLocale } from 'next-intl'
import { useParams } from 'next/navigation'
import { useRouter, usePathname } from '@/lib/i18n/routing'

/** The current query, or undefined when there is none (next-intl turns `{}` into a bare `?`). */
function currentQuery(): Record<string, string[]> | undefined {
  const search = new URLSearchParams(window.location.search)
  const keys = [...search.keys()]
  if (keys.length === 0) return undefined
  return Object.fromEntries(keys.map((key) => [key, search.getAll(key)]))
}

export function LocaleSwitcher({ className = '' }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const params = useParams()

  const switchLocale = () => {
    const newLocale = locale === 'cs' ? 'en' : 'cs'
    // usePathname() returns the route template (/produkty/[slug]), so the params
    // that fill it must go along, and so must the query: a guest's order page
    // only opens with ?t=<token>. The cast is needed because TypeScript cannot
    // tell that the params belong to this template.
    const href = { pathname, params, query: currentQuery() } as Parameters<typeof router.replace>[0]
    router.replace(href, { locale: newLocale })
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      className={`text-sm font-semibold uppercase tracking-wide underline-offset-4 hover:underline ${className}`}
      aria-label={locale === 'cs' ? 'Switch to English' : 'Přepnout do češtiny'}
    >
      <span aria-hidden="true">
        <span className={locale === 'cs' ? 'font-extrabold' : 'opacity-70'}>CS</span>
        {' / '}
        <span className={locale === 'en' ? 'font-extrabold' : 'opacity-70'}>EN</span>
      </span>
    </button>
  )
}
