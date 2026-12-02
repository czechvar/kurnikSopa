import { getTranslations } from 'next-intl/server'
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = { params: Promise<{ locale: 'cs' | 'en'; token: string }> }

export default async function ResetPasswordPage({ params }: Props) {
  const { locale, token } = await params
  const t = await getTranslations({ locale, namespace: 'auth.reset' })
  return (
    <>
      <PageHeader compact title={t('title')} />
      <div className="mx-auto max-w-md px-5 py-12 md:py-16">
        <ResetPasswordForm token={token} />
      </div>
    </>
  )
}
