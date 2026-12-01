import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { redirect } from '@/lib/i18n/routing'
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = { params: Promise<{ locale: 'cs' | 'en' }> }

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (user) {
    redirect({ href: '/ucet', locale })
  }
  const t = await getTranslations({ locale, namespace: 'auth.forgot' })
  return (
    <>
      <PageHeader compact title={t('title')} />
      <div className="mx-auto max-w-md px-5 py-12 md:py-16">
        <p className="text-ink-muted mb-6">{t('intro')}</p>
        <ForgotPasswordForm />
      </div>
    </>
  )
}
