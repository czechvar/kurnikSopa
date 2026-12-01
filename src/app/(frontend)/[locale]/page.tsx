import { getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { Link } from '@/lib/i18n/routing'
import { publishedPostsWhere } from '@/lib/posts/queries'
import { buttonClass } from '@/components/ui/button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DateBlock } from '@/components/ui/DateBlock'
import { Backdrop } from '@/components/ui/Backdrop'
import { Burst, Grain } from '@/components/ui/Doodles'
import { ContactIcon } from '@/components/ui/ContactIcon'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { EggPhoto } from '@/components/ui/EggPhoto'
import { FarmStats } from '@/components/ui/FarmStats'
import { Photo } from '@/components/ui/Photo'
import { PhotoGallery } from '@/components/ui/PhotoGallery'
import { Wave } from '@/components/ui/Wave'
import { Illustration, type IllustrationName } from '@/components/illustrations/Illustration'
import { ProductCard } from '@/components/products/ProductCard'
import { PostCard } from '@/components/blog/PostCard'
import { ABOUT_PAGE_SLUG } from '@/collections/Pages'
import { telHref } from '@/lib/contact'
import { populatedMedia, populatedMediaList } from '@/lib/media'
import { formatPhone } from '@/lib/utils'

// Scheduled posts and the next event change over time; re-render every 5 min.
export const revalidate = 300

const FARM_CARDS: Array<{ key: string; illustration: IllustrationName }> = [
  { key: 'chickens', illustration: 'chicken' },
  { key: 'rabbits', illustration: 'rabbit' },
  { key: 'hens', illustration: 'hen' },
  { key: 'geese', illustration: 'goose' },
  { key: 'vegetables', illustration: 'vegetables' },
  { key: 'microgreens', illustration: 'microgreens' },
]

type Props = {
  params: Promise<{ locale: 'cs' | 'en' }>
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('home')
  const tNav = await getTranslations('nav')
  const tCommon = await getTranslations('common')
  const tAbout = await getTranslations('about')
  const tHow = await getTranslations('howTo')
  const payload = await getPayload()

  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)

  const [settings, about, featured, posts, events] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings', depth: 1, locale }),
    payload.find({
      collection: 'pages',
      where: { slug: { equals: ABOUT_PAGE_SLUG } },
      limit: 1,
      depth: 1,
      locale,
    }),
    payload.find({
      collection: 'products',
      where: { and: [{ featured: { equals: true } }, { status: { equals: 'published' } }] },
      limit: 3,
      depth: 1,
      locale,
    }),
    payload.find({
      collection: 'posts',
      where: publishedPostsWhere(),
      sort: '-publishedAt',
      limit: 3,
      depth: 1,
      locale,
    }),
    payload.find({
      collection: 'events',
      where: {
        and: [
          { status: { in: ['upcoming', 'full'] } },
          { date: { greater_than_equal: startOfToday.toISOString() } },
        ],
      },
      sort: 'date',
      limit: 1,
      depth: 0,
      locale,
    }),
  ])
  const nextEvent = events.docs[0] ?? null
  const spotsLeft =
    nextEvent?.capacity && nextEvent.registeredCount != null
      ? nextEvent.capacity - nextEvent.registeredCount
      : null
  // Set by the farm under Nastavení webu → Fotky na úvodní stránce. The first
  // gallery photo is the egg by the ordering steps, the rest make the gallery.
  const heroPhoto = populatedMedia(settings.homepage?.heroImage)
  const [welcomePhoto = null, ...galleryPhotos] = populatedMediaList(settings.homepage?.gallery)
  const aboutPhoto = populatedMedia(about.docs[0]?.heroImage)
  const phone = settings.contact?.phone
  const allEvents = (
    <Link href="/akce" className={buttonClass('primary', 'md', 'shrink-0 self-start')}>
      {t('events.all')}
    </Link>
  )

  return (
    <>
      {/* 1 · Hero */}
      <section className="on-dark relative isolate flex min-h-[34rem] items-center justify-center overflow-x-clip px-5 py-20 text-center text-ground md:min-h-[42rem]">
        <Backdrop photo={heroPhoto} shade="photo-shade-center" />
        <Wave edge="top" />
        <div className="relative max-w-4xl">
          <p className="eyebrow text-accent md:text-4xl">{t('hero.eyebrow')}</p>
          <h1 className="mt-3 text-4xl leading-[1.1] text-ground sm:text-5xl md:text-6xl">{t('hero.title')}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg md:text-xl">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/produkty" className={buttonClass('primary', 'lg', 'w-full sm:w-auto')}>
              {t('hero.cta')}
            </Link>
            <Link
              href="/akce"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-ground px-8 py-3.5 font-heading font-bold text-ground transition-colors hover:bg-ground hover:text-ink sm:w-auto"
            >
              {t('hero.eventsCta')}
            </Link>
          </div>
          <Burst className="absolute -right-4 -top-16 hidden h-24 w-24 rotate-[35deg] text-accent md:block" />
        </div>
        <Wave edge="bottom" className="text-ground-sunken" />
      </section>

      {/* 2 · How ordering works */}
      <section className="relative overflow-x-clip bg-ground-sunken px-5 pb-16 pt-12 md:px-6 md:pb-24 md:pt-16">
        <SectionHeading eyebrow={tHow('eyebrow')} title={tHow('title')} lead={tHow('lead')} />
        <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Burst size="large" className="absolute -left-6 -top-16 h-32 w-32 -rotate-[38deg] text-ink md:-left-14 md:-top-20 md:h-40 md:w-40" />
            <EggPhoto photo={welcomePhoto} fallback="hen" sizes="(min-width: 768px) 520px, 100vw" className="mx-auto max-w-md" />
            <Grain className="absolute -bottom-6 right-0 h-24 w-32 text-leaf" />
          </div>
          <div className="flex flex-col gap-6">
            {[
              { title: tHow('orderTitle'), body: tHow('orderBody') },
              { title: tHow('pickupTitle'), body: tHow('pickupBody') },
            ].map((step) => (
              <div key={step.title} className="rounded-2xl border-l-[6px] border-leaf bg-ground p-6 shadow-[0_12px_40px_rgb(18_48_12/0.07)] md:p-8">
                <h3 className="text-xl text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{step.body}</p>
              </div>
            ))}
            {phone && (
              <a href={telHref(phone)} className="group flex items-center gap-4 self-start">
                <ContactIcon name="phone" className="transition-colors group-hover:bg-accent-strong" />
                <span>
                  <span className="eyebrow block">{tHow('ask')}</span>
                  <span className="block font-heading text-2xl font-bold text-ink group-hover:underline">{formatPhone(phone)}</span>
                </span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 3 · About */}
      <section className="px-5 py-16 md:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading align="left" eyebrow={t('about.eyebrow')} title={t('about.title')} />
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">{t('about.description')}</p>
            <Link href="/o-nas" className={buttonClass('primary', 'md', 'mt-8')}>
              {tNav('about')}
            </Link>
          </div>
          <div className="relative pl-6 pt-10">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-panel-sage">
              {aboutPhoto ? (
                <Photo media={aboutPhoto} sizes="(min-width: 768px) 540px, 100vw" />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Illustration name="goose" className="h-2/5 w-2/5 text-ink" />
                </div>
              )}
            </div>
            <p className="absolute left-0 top-0 max-w-[15rem] rounded-2xl bg-accent px-6 py-5 font-heading text-xl font-bold leading-snug text-ink-deep">
              {tAbout('stats.since')} 2018
            </p>
            <Burst className="absolute -bottom-8 -left-2 h-16 w-16 -rotate-[140deg] text-leaf" />
          </div>
        </div>
      </section>

      {/* 4 · What we raise */}
      <section className="relative bg-ground-sunken px-5 py-20 md:px-6 md:py-28">
        <Wave edge="top" />
        <SectionHeading eyebrow={t('farmSection.eyebrow')} title={t('farmSection.title')} />
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FARM_CARDS.map(({ key, illustration }) => (
            <article key={key} className="text-center">
              <span className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-ground">
                <Illustration name={illustration} className="h-14 w-14 text-ink" />
              </span>
              <h3 className="mb-2 text-xl text-ink first-letter:uppercase">{t(`farm.${key}.title`)}</h3>
              <p className="leading-relaxed text-ink-muted">{t(`farm.${key}.body`)}</p>
            </article>
          ))}
        </div>
        <Wave edge="bottom" />
      </section>

      {/* 5 · The farm in numbers */}
      <section className="overflow-x-clip px-5 py-16 md:px-6 md:py-20">
        <SectionHeading eyebrow={t('stats.eyebrow')} title={t('stats.title')} />
        <FarmStats className="mx-auto mt-16 max-w-5xl" />
      </section>

      {/* 6 · Featured products — omitted when none are flagged */}
      {featured.docs.length > 0 && (
        <section className="px-5 pb-20 pt-4 md:px-6 md:pb-28">
          <SectionHeading eyebrow={t('featured.subtitle')} title={t('featured.title')} />
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.docs.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/produkty" className={buttonClass('outline')}>
              {t('featured.all')}
            </Link>
          </div>
        </section>
      )}

      {/* 7 · Gallery — omitted until the farm picks photos */}
      {galleryPhotos.length > 0 && (
        <section className="relative bg-ground-sunken px-5 py-20 md:px-6 md:py-28">
          <Wave edge="top" />
          <SectionHeading eyebrow={t('gallery.eyebrow')} title={tCommon('farmPhotos')} />
          <PhotoGallery photos={galleryPhotos} label={tCommon('farmPhotos')} className="mx-auto mt-12 max-w-6xl" />
        </section>
      )}

      {/* 8 · Next event */}
      <section className="on-dark relative isolate px-5 py-24 text-ground md:px-6 md:py-32">
        <Backdrop />
        <Wave edge="top" className={galleryPhotos.length > 0 ? 'text-ground-sunken' : 'text-ground'} />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <SectionHeading align="left" onDark eyebrow={t('events.eyebrow')} title={t('events.subtitle')} className="max-w-md" />
          {nextEvent ? (
            <div className="w-full max-w-xl rounded-2xl bg-ground p-6 text-ink md:p-8">
              <div className="mb-6 flex items-center gap-5">
                <DateBlock date={nextEvent.date} locale={locale} />
                <div>
                  <h3 className="text-2xl leading-tight text-ink">{nextEvent.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {[
                      nextEvent.startTime,
                      nextEvent.location,
                      nextEvent.status === 'full'
                        ? t('events.full')
                        : spotsLeft !== null
                          ? t('events.spotsLeft', { count: spotsLeft })
                          : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              </div>
              {allEvents}
            </div>
          ) : (
            allEvents
          )}
        </div>
        <Wave edge="bottom" />
      </section>

      {/* 9 · News — omitted when nothing is published and due */}
      {posts.docs.length > 0 && (
        <section className="px-5 pt-16 md:px-6 md:pt-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4">
            <SectionHeading align="left" eyebrow={t('news.eyebrow')} title={t('news.title')} />
            <Link href="/blog" className={buttonClass('primary')}>
              {t('news.all')}
            </Link>
          </div>
          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.docs.map((post, i) => (
              <PostCard key={post.id} post={post} locale={locale} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* 10 · To the shop */}
      <section className="overflow-x-clip px-5 pb-28 pt-24 md:px-6 md:pb-36 md:pt-28">
        <CtaBanner />
      </section>
    </>
  )
}
