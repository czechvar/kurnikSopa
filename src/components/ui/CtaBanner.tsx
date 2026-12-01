import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { buttonClass } from './button'
import { Burst, Grain } from './Doodles'

/** Closing invitation to the shop. */
export async function CtaBanner() {
  const t = await getTranslations('home.cta')
  return (
    <div className="relative mx-auto max-w-6xl rounded-2xl border-b-[6px] border-accent bg-ink px-6 py-10 text-ground md:px-14 md:py-14">
      <Burst size="large" className="absolute -left-3 -top-12 h-24 w-24 -rotate-[30deg] text-accent md:-left-9 md:-top-14 md:h-28 md:w-28" />
      <Grain className="absolute -bottom-6 right-2 h-20 w-28 text-accent md:right-6" />
      <div className="on-dark relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl text-accent md:text-3xl">{t('title')}</h2>
          <p className="mt-2 text-lg leading-relaxed">{t('body')}</p>
        </div>
        <Link href="/produkty" className={buttonClass('primary', 'lg', 'shrink-0')}>
          {t('button')}
        </Link>
      </div>
    </div>
  )
}
