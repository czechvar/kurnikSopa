import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { buttonClass } from '@/components/ui/button'
import { Burst } from '@/components/ui/Doodles'
import { Illustration } from '@/components/illustrations/Illustration'

export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <div className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28">
      <span className="shape-egg relative mx-auto flex h-44 w-40 items-center justify-center bg-accent">
        <Illustration name="hen" className="h-24 w-24 text-ink" />
        <Burst className="absolute -right-10 -top-10 h-16 w-16 rotate-[35deg] text-ink" />
      </span>
      <h1 className="mt-8 text-5xl text-ink md:text-6xl">404</h1>
      <p className="mb-8 mt-3 text-xl text-ink-muted">{t('body')}</p>
      <Link href="/" className={buttonClass('primary')}>
        {t('home')}
      </Link>
    </div>
  )
}
