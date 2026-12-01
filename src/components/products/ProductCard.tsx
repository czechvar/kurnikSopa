import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { focalPosition, getMediaUrl } from '@/lib/media'
import { formatPrice } from '@/lib/utils'
import { availabilityOf } from '@/lib/products/availability'
import { Illustration } from '@/components/illustrations/Illustration'
import { illustrationForCategory } from '@/components/illustrations/category-map'
import { Badge } from '@/components/ui/Badge'
import { buttonClass } from '@/components/ui/button'
import type { Product } from '@/payload-types'

type Props = {
  product: Product
  /** Alternates the tinted panel behind products without a photo. */
  index?: number
}

export async function ProductCard({ product, index = 0 }: Props) {
  const t = await getTranslations('products')
  const tCommon = await getTranslations('common')
  const category = product.category && typeof product.category === 'object' ? product.category : null
  const firstImage =
    product.images?.[0]?.image && typeof product.images[0].image === 'object'
      ? product.images[0].image
      : null
  const imageUrl = getMediaUrl(firstImage)
  const availability = availabilityOf(product)
  const badge =
    product.soldBy === 'batch' ? (
      <Badge>{t('bookable')}</Badge>
    ) : !availability.available ? (
      <Badge className="bg-ground text-ink-muted">{t(availability.reason)}</Badge>
    ) : product.seasonal ? (
      <Badge>{t('seasonal')}</Badge>
    ) : null

  return (
    <Link
      href={{ pathname: '/produkty/[slug]', params: { slug: product.slug! } }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-ground-sunken transition-shadow hover:shadow-[0_14px_40px_rgb(18_48_12/0.14)]"
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden ${index % 2 ? 'bg-panel-sage' : 'bg-panel-butter'}`}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={firstImage?.alt || product.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            style={{ objectPosition: focalPosition(firstImage) }}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Illustration name={illustrationForCategory(category?.slug)} className="h-24 w-24 text-ink" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          {category && <p className="text-sm font-semibold text-leaf-ink">{category.name}</p>}
          {badge}
        </div>
        <h3 className="text-xl leading-snug text-ink">{product.name}</h3>
        {product.shortDescription && (
          <p className="mt-2 line-clamp-2 text-ink-muted">{product.shortDescription}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <p className="font-heading text-xl font-bold text-ink">
            {formatPrice(product.price)}
            {product.unit && (
              <span className="font-sans text-sm font-normal text-ink-muted"> / {t(`units.${product.unit}`)}</span>
            )}
          </p>
          <span className={buttonClass('primary', 'sm', 'group-hover:bg-accent-strong group-hover:border-accent-strong')}>
            {tCommon('readMore')}
          </span>
        </div>
      </div>
    </Link>
  )
}
