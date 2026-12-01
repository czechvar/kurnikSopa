import { createElement, type ComponentProps, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readdirSync } from 'node:fs'
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { NextIntlClientProvider } from 'next-intl'
import { AppRouterContext, type AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime'
import { PathnameContext, PathParamsContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime'
import { LocaleSwitcher } from '@/components/common/LocaleSwitcher'
import { getPathname, routing } from '@/lib/i18n/routing'

/**
 * Presses the CS / EN switcher on a page and returns the address it navigates
 * to. Runs the real component, the real next-intl router and the real route
 * map; only Next's router (which a browser would provide) is stood in for,
 * through the same React contexts Next itself fills in.
 */

type Locale = (typeof routing.locales)[number]
type Params = Record<string, string>

function pressSwitcher(address: string, params: Params = {}): string {
  const { pathname, search, host } = new URL(address, 'http://localhost:3000')
  const locale = pathname.split('/')[1] as Locale
  const replace = vi.fn<AppRouterInstance['replace']>()
  let button: ReactElement<ComponentProps<'button'>> | undefined

  function Page() {
    button = LocaleSwitcher({}) as ReactElement<ComponentProps<'button'>>
    return button
  }

  const router: AppRouterInstance = {
    replace,
    push: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  }
  renderToStaticMarkup(
    createElement(AppRouterContext.Provider, { value: router },
      createElement(PathnameContext.Provider, { value: pathname },
        createElement(PathParamsContext.Provider, { value: { locale, ...params } },
          createElement(NextIntlClientProvider, { locale, messages: {} } as ComponentProps<typeof NextIntlClientProvider>,
            createElement(Page))))),
  )

  vi.stubGlobal('window', { location: { pathname, search, host } })
  vi.stubGlobal('document', { cookie: '' })
  button!.props.onClick!({} as Parameters<NonNullable<ComponentProps<'button'>['onClick']>>[0])

  expect(replace).toHaveBeenCalledTimes(1)
  return replace.mock.calls[0][0]
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('CS / EN switcher', () => {
  it.each<[page: string, cs: string, en: string, params: Params]>([
    ['home', '/cs', '/en', {}],
    ['product list', '/cs/produkty', '/en/products', {}],
    ['product', '/cs/produkty/vejce-z-pastvy', '/en/products/vejce-z-pastvy', { slug: 'vejce-z-pastvy' }],
    ['event', '/cs/akce/den-na-farme', '/en/events/den-na-farme', { slug: 'den-na-farme' }],
    ['post', '/cs/blog/jarni-kuratka', '/en/blog/jarni-kuratka', { slug: 'jarni-kuratka' }],
    ['thank-you page', '/cs/pokladna/dekujeme/KS-2026-0001', '/en/checkout/thank-you/KS-2026-0001', { orderNumber: 'KS-2026-0001' }],
    ['order detail', '/cs/ucet/objednavky/KS-2026-0001', '/en/account/orders/KS-2026-0001', { orderNumber: 'KS-2026-0001' }],
    ['password reset', '/cs/obnova-hesla/abc123', '/en/reset-password/abc123', { token: 'abc123' }],
    ['invitation', '/cs/pozvanka/abc123', '/en/invitation/abc123', { token: 'abc123' }],
    ['cookies', '/cs/cookies', '/en/cookies', {}],
    ['terms', '/cs/obchodni-podminky', '/en/obchodni-podminky', {}],
    ['privacy policy', '/cs/ochrana-osobnich-udaju', '/en/ochrana-osobnich-udaju', {}],
  ])('opens the same %s in the other language, both ways', (_page, cs, en, params) => {
    expect(pressSwitcher(cs, params)).toBe(en)
    expect(pressSwitcher(en, params)).toBe(cs)
  })

  it('keeps the access token a guest needs to open their order', () => {
    const params = { orderNumber: 'KS-2026-0001' }
    expect(pressSwitcher('/cs/pokladna/dekujeme/KS-2026-0001?t=s3cret', params)).toBe('/en/checkout/thank-you/KS-2026-0001?t=s3cret')
    expect(pressSwitcher('/en/checkout/thank-you/KS-2026-0001?t=s3cret', params)).toBe('/cs/pokladna/dekujeme/KS-2026-0001?t=s3cret')
  })

  it('keeps the query on pages outside the route map and on repeated keys', () => {
    expect(pressSwitcher('/cs/cookies?ref=banner')).toBe('/en/cookies?ref=banner')
    expect(pressSwitcher('/cs/produkty?kategorie=vejce&kategorie=drubez')).toBe('/en/products?kategorie=vejce&kategorie=drubez')
  })

  it('keeps the escaping of a non-ASCII segment', () => {
    expect(pressSwitcher('/cs/produkty/%C5%A1opa', { slug: '%C5%A1opa' })).toBe('/en/products/%C5%A1opa')
  })
})

describe('every storefront page', () => {
  const APP_DIR = path.resolve(__dirname, '../../../src/app/(frontend)/[locale]')
  const routes = readdirSync(APP_DIR, { recursive: true, encoding: 'utf8' })
    .filter((file) => path.basename(file) === 'page.tsx')
    .map((file) => path.posix.join('/', path.dirname(file).split(path.sep).join('/')))

  it('finds the pages at all', () => {
    expect(routes).toContain('/produkty/[slug]')
    expect(routes).toContain('/obchodni-podminky')
  })

  it.each(routes)('%s can be switched there and back', (route) => {
    const params: Params = {}
    for (const [, name] of route.matchAll(/\[(\w+)\]/g)) params[name] = `some-${name.toLowerCase()}`

    // Typed as one concrete route; the directory listing is what varies.
    const cs = getPathname({ locale: 'cs', href: { pathname: route as '/produkty/[slug]', params: params as { slug: string } } })
    const en = pressSwitcher(cs, params)

    expect(en).toMatch(/^\/en(\/|$)/)
    expect(pressSwitcher(en, params)).toBe(cs)
  })
})
