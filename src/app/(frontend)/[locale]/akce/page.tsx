import { getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { PageHeader } from '@/components/ui/PageHeader'
import { EventRow } from '@/components/events/EventRow'

type Props = {
  params: Promise<{ locale: 'cs' | 'en' }>
}

export default async function EventsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('events')
  const payload = await getPayload()

  const events = await payload.find({
    collection: 'events',
    where: { status: { in: ['upcoming', 'full'] } },
    sort: 'date',
    limit: 50,
    locale,
  })

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />
      <div className="bg-ground px-5 py-14 md:px-6 md:py-20">
        {events.docs.length === 0 ? (
          <p className="mx-auto max-w-xl text-center text-ink-muted">{t('empty')}</p>
        ) : (
          <ul className="mx-auto max-w-4xl space-y-6">
            {events.docs.map((event) => (
              <li key={event.id}>
                <EventRow event={event} locale={locale} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
