import type { ReactNode } from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { getSiteSettings } from '@/lib/site-settings'
import { formatPhone } from '@/lib/utils'
import { FooterCookiesLink } from './FooterCookiesLink'
import { Illustration } from '@/components/illustrations/Illustration'
import { Wave } from '@/components/ui/Wave'
import { Logo } from './Logo'

export async function FooterComponent({ authActions }: { authActions?: ReactNode }) {
  const t = await getTranslations('footer')
  const tCommon = await getTranslations('common')
  const tNav = await getTranslations('nav')
  const locale = await getLocale()
  const settings = await getSiteSettings()

  const currentYear = new Date().getFullYear()
  // These two pages live outside the next-intl pathname map.
  const cookiesHref = `/${locale}/cookies`
  const termsHref = `/${locale}/obchodni-podminky`
  const privacyHref = `/${locale}/ochrana-osobnich-udaju`

  const phone = settings.contact?.phone?.replace(/\s+/g, '')
  const phoneDigits = phone?.replace(/^\+?420/, '')
  const whatsapp = settings.contact?.whatsapp?.replace(/\s+/g, '').replace(/^\+?420/, '')
  const email = settings.contact?.email
  const address = settings.address
  const link = 'hover:text-ink hover:underline underline-offset-4'
  const legal = 'underline underline-offset-4 hover:text-accent'

  return (
    <footer className="relative mt-auto bg-ground-sunken text-ink-muted">
      <Wave edge="top" />
      <div className="px-5 pb-4 pt-12 md:px-6 md:pb-6 md:pt-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 flex items-center gap-5 lg:col-span-1 lg:block">
            <Logo className="h-12 w-auto shrink-0 text-ink lg:h-14" />
            <div className="text-sm leading-relaxed">
              <p className="lg:mt-4">{tCommon('tagline')}</p>
              {address && (
                <p className="lg:mt-2">
                  {address.street && <>{address.street}<br /></>}
                  {address.zip} {address.city}
                </p>
              )}
            </div>
          </div>

          <div>
            <h2 className="mb-2 font-heading text-base text-ink">{t('contactHeading')}</h2>
            <ul className="space-y-1.5 text-sm">
              {phone && (
                <li><a href={`tel:+420${phoneDigits}`} className={link}>{formatPhone(phone)}</a></li>
              )}
              {email && (
                <li><a href={`mailto:${email}`} className={link}>{email}</a></li>
              )}
              {whatsapp && (
                <li>
                  <a href={`https://wa.me/420${whatsapp}`} target="_blank" rel="noopener noreferrer" className={link}>
                    {t('whatsapp')}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="mb-2 font-heading text-base text-ink">{t('shopHeading')}</h2>
            <ul className="space-y-1.5 text-sm">
              <li><Link href="/produkty" className={link}>{tNav('products')}</Link></li>
              <li><Link href="/akce" className={link}>{tNav('events')}</Link></li>
              <li><Link href="/blog" className={link}>{tNav('blog')}</Link></li>
              <li><Link href="/kontakt" className={link}>{tNav('contact')}</Link></li>
            </ul>
          </div>

          <div className="text-sm">
            <h2 className="mb-2 font-heading text-base text-ink">{t('accountHeading')}</h2>
            {authActions}
          </div>
        </div>
      </div>
      <Illustration name="scene" className="block h-16 w-full text-ink md:h-32" />
      <div className="on-dark bg-ink px-5 text-panel-sage md:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 py-4 text-xs md:gap-4 md:py-5 md:flex-row md:items-center md:justify-between">
          <p>{t('copyright', { year: currentYear })}</p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={termsHref} className={legal}>{t('terms')}</a>
            <a href={privacyHref} className={legal}>{t('privacy')}</a>
            <a href={cookiesHref} className={legal}>{t('cookies')}</a>
            <FooterCookiesLink />
          </nav>
        </div>
      </div>
    </footer>
  )
}
