import { getTranslations } from 'next-intl/server'
import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Link, redirect } from '@/lib/i18n/routing'
import { PersonalInfoForm } from '@/components/account/PersonalInfoForm'
import { AddressesManager } from '@/components/account/AddressesManager'
import { ChangePasswordForm } from '@/components/account/ChangePasswordForm'
import { DeleteAccountSection } from '@/components/account/DeleteAccountSection'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = { params: Promise<{ locale: 'cs' | 'en' }> }

export default async function AccountPage({ params }: Props) {
  const { locale } = await params
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) {
    redirect({ href: '/prihlaseni', locale })
  }

  const t = await getTranslations({ locale, namespace: 'account' })

  return (
    <>
      <PageHeader compact title={t('title')} />
      <div className="mx-auto max-w-2xl space-y-12 px-5 py-12 md:px-6 md:py-16">
        <Link
          href="/ucet/objednavky"
          className="block rounded-2xl border-l-[6px] border-leaf bg-ground p-6 shadow-[0_12px_40px_rgb(18_48_12/0.07)] transition-shadow hover:shadow-[0_14px_40px_rgb(18_48_12/0.16)]"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold">{t('orders.title')}</span>
            <span className="text-sm text-ink">{t('orders.linkCardCta')} →</span>
          </div>
        </Link>
        <PersonalInfoForm
          userId={user!.id}
          email={user!.email}
          defaultValues={{
            firstName: user!.firstName ?? '',
            lastName: user!.lastName ?? '',
            phone: user!.phone ?? '',
          }}
        />
        <AddressesManager
          userId={user!.id}
          defaultAddresses={user!.addresses ?? []}
        />
        <ChangePasswordForm userEmail={user!.email} userId={user!.id} />
        <DeleteAccountSection userId={user!.id} userEmail={user!.email} />
      </div>
    </>
  )
}
