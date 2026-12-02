import { getTranslations } from 'next-intl/server'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getPayload } from '@/lib/payload'
import { CtaBanner } from '@/components/ui/CtaBanner'
import { Burst, Grain } from '@/components/ui/Doodles'
import { EggPhoto } from '@/components/ui/EggPhoto'
import { FarmStats } from '@/components/ui/FarmStats'
import { PageHeader } from '@/components/ui/PageHeader'
import { PhotoGallery } from '@/components/ui/PhotoGallery'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Wave } from '@/components/ui/Wave'
import { ABOUT_PAGE_SLUG } from '@/collections/Pages'
import { populatedMedia, populatedMediaList } from '@/lib/media'

type Props = {
  params: Promise<{ locale: 'cs' | 'en' }>
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('about')
  const tCommon = await getTranslations('common')
  const tHome = await getTranslations('home')
  const payload = await getPayload()

  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: ABOUT_PAGE_SLUG } },
    limit: 1,
    depth: 1,
    locale,
  })
  const page = result.docs[0]
  const cover = populatedMedia(page?.heroImage)
  const gallery = populatedMediaList(page?.gallery)

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />
      <section className="overflow-x-clip px-5 py-16 md:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.1fr] md:gap-12 lg:gap-20">
          <div className="relative self-start md:sticky md:top-32">
            <Burst size="large" className="absolute -left-6 -top-16 h-32 w-32 -rotate-[38deg] text-ink md:-left-12" />
            <EggPhoto photo={cover} fallback="hen" sizes="(min-width: 768px) 520px, 100vw" className="mx-auto max-w-md" />
            <Grain className="absolute -bottom-8 right-0 h-24 w-32 text-leaf" />
          </div>
          <div>
            {page?.content ? (
              <div className="prose prose-lg max-w-[65ch] [&>div>:first-child]:mt-0">
                <RichText data={page.content} />
              </div>
            ) : (
              <>
                <h2 className="text-3xl text-ink">{t('farmStory')}</h2>
                <p className="mt-3 text-lg leading-relaxed text-ink-muted">{t('fallback')}</p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="relative bg-ground-sunken px-5 py-20 md:px-6 md:py-28">
        <Wave edge="top" />
        <SectionHeading eyebrow={tHome('stats.eyebrow')} title={tHome('stats.title')} />
        <FarmStats className="mx-auto mt-16 max-w-5xl" />
        <Wave edge="bottom" />
      </section>

      {gallery.length > 0 && (
        <section className="px-5 pt-16 md:px-6 md:pt-20">
          <SectionHeading eyebrow={tHome('gallery.eyebrow')} title={tCommon('farmPhotos')} />
          <PhotoGallery photos={gallery} label={tCommon('farmPhotos')} className="mx-auto mt-12 max-w-6xl" />
        </section>
      )}

      <section className="overflow-x-clip px-5 pb-28 pt-24 md:px-6 md:pb-36">
        <CtaBanner />
      </section>
    </>
  )
}
