import { getTranslations } from 'next-intl/server'
import { getSiteSettings } from '@/lib/site-settings'
import { formatPhone } from '@/lib/utils'
import { AcceptInvitationForm } from '@/components/auth/AcceptInvitationForm'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = { params: Promise<{ locale: 'cs' | 'en'; token: string }> }

export default async function InvitationPage({ params }: Props) {
  const { locale, token } = await params
  const t = await getTranslations({ locale, namespace: 'auth.invite' })
  const settings = await getSiteSettings()
  const phone = settings.contact?.phone ? formatPhone(settings.contact.phone) : null
  return (
    <>
      <PageHeader compact title={t('title')} />
      <div className="mx-auto max-w-md px-5 py-12 md:py-16">
        <AcceptInvitationForm token={token} farmPhone={phone} />
      </div>
    </>
  )
}
