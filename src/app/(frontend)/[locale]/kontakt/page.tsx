import type { ReactNode } from 'react'
import { getTranslations } from 'next-intl/server'
import { getPayload } from '@/lib/payload'
import { formatPhone } from '@/lib/utils'
import { telHref, whatsappHref } from '@/lib/contact'
import { ContactIcon, type ContactIconName } from '@/components/ui/ContactIcon'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = {
  params: Promise<{ locale: 'cs' | 'en' }>
}

type ActionProps = { icon: ContactIconName; href: string; label: string; value: string; external?: boolean }

/** One way to reach the farm, as a card you can tap anywhere. */
function Action({ icon, href, label, value, external }: ActionProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex items-center gap-5 rounded-2xl bg-ground-sunken p-6 text-ink transition-colors hover:bg-panel-sage"
    >
      <ContactIcon name={icon} />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-leaf-ink">{label}</span>
        <span className="mt-0.5 block break-words font-heading text-xl font-bold group-hover:underline">{value}</span>
      </span>
    </a>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-leaf-ink">{label}</dt>
      <dd className="mt-1 text-ink-deep">{children}</dd>
    </div>
  )
}

/**
 * Three channels that actually reach the farm. The old page had a message
 * form with no submit handler — anything typed into it was lost — so it is
 * gone until a real one is built.
 */
export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('contact')
  const tCommon = await getTranslations('common')
  const tEvents = await getTranslations('events')
  const payload = await getPayload()
  const settings = await payload.findGlobal({ slug: 'site-settings', locale })

  const phone = settings.contact?.phone
  const whatsapp = settings.contact?.whatsapp
  const email = settings.contact?.email
  const address = settings.address

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} lead={t('lead')} />
      <div className="px-5 pb-28 pt-14 md:px-6 md:pb-36 md:pt-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4">
            {phone && <Action icon="phone" href={telHref(phone)} label={t('call')} value={formatPhone(phone)} />}
            {whatsapp && (
              <Action icon="chat" href={whatsappHref(whatsapp)} label={tEvents('whatsapp')} value={formatPhone(whatsapp)} external />
            )}
            {email && <Action icon="mail" href={`mailto:${email}`} label={t('write')} value={email} />}
          </div>

          <dl className="space-y-5 self-start rounded-2xl border-l-[6px] border-leaf bg-ground p-6 shadow-[0_12px_40px_rgb(18_48_12/0.1)] md:p-10">
            {settings.owner && <Row label={t('owner')}>{settings.owner}</Row>}
            {address && (
              <Row label={tCommon('address')}>
                {address.street && <>{address.street}<br /></>}
                {address.zip} {address.city}
              </Row>
            )}
            {settings.openingHours && (
              <Row label={t('hours')}>
                <span className="whitespace-pre-line">{settings.openingHours}</span>
              </Row>
            )}
            {(settings.social?.facebook || settings.social?.instagram) && (
              <Row label={t('social')}>
                <span className="flex gap-4">
                  {settings.social?.facebook && (
                    <a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                      Facebook
                    </a>
                  )}
                  {settings.social?.instagram && (
                    <a href={settings.social.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                      Instagram
                    </a>
                  )}
                </span>
              </Row>
            )}
          </dl>
        </div>
      </div>
    </>
  )
}
