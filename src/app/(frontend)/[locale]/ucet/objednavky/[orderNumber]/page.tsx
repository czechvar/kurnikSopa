import { headers } from 'next/headers'
import { getPayload } from 'payload'
import config from '@payload-config'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { redirect } from '@/lib/i18n/routing'
import { OrderDetail } from '@/components/orders/OrderDetail'
import { BookingPanel } from '@/components/orders/BookingPanel'
import { DEFAULT_ORDER_STATUS, orderStatusClasses, paymentStatusClasses } from '@/components/orders/statusClasses'
import type { SiteSetting } from '@/payload-types'
import { PageHeader } from '@/components/ui/PageHeader'

type Props = { params: Promise<{ locale: 'cs' | 'en'; orderNumber: string }> }

export default async function OrderHistoryDetailPage({ params }: Props) {
  const { locale, orderNumber } = await params
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) {
    redirect({ href: '/prihlaseni', locale })
  }

  // customer filter is defense-in-depth on top of the collection's access rule —
  // returns notFound (not forbidden) so we don't leak whether an order# exists
  const { docs } = await payload.find({
    collection: 'orders',
    where: {
      orderNumber: { equals: orderNumber },
      customer: { equals: user!.id },
    },
    limit: 1,
    depth: 1,
  })
  const order = docs[0]
  if (!order) notFound()

  const settings = (await payload.findGlobal({ slug: 'site-settings', depth: 0 })) as SiteSetting
  const t = await getTranslations({ locale, namespace: 'account.orders' })

  const paymentClass = paymentStatusClasses[order.paymentStatus ?? 'unpaid']
  const orderClass = orderStatusClasses[order.orderStatus ?? DEFAULT_ORDER_STATUS]

  return (
    <>
      <PageHeader
        compact
        title={`${t('detail.breadcrumb')} · ${order.orderNumber}`}
        crumbs={[{ href: '/ucet/objednavky', label: t('title') }]}
      />
      <div className="mx-auto max-w-3xl space-y-6 px-5 py-12 md:px-6 md:py-16">
        <div className="flex flex-wrap gap-2">
          <span className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${paymentClass}`}>
            {t(`paymentStatus.${order.paymentStatus ?? 'unpaid'}`)}
          </span>
          <span className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${orderClass}`}>
            {t(`orderStatus.${order.orderStatus ?? DEFAULT_ORDER_STATUS}`)}
          </span>
        </div>

      <BookingPanel payload={payload} order={order} settings={settings} locale={locale} token={null} />
      <OrderDetail order={order} settings={settings} locale={locale} />
      </div>
    </>
  )
}
