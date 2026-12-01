import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/routing'
import { focalPosition, getMediaUrl } from '@/lib/media'
import { Illustration } from '@/components/illustrations/Illustration'
import type { Post } from '@/payload-types'

type Props = {
  post: Post
  locale: 'cs' | 'en'
  index?: number
}

const FALLBACK = ['goose', 'microgreens', 'hen'] as const

export async function PostCard({ post, locale, index = 0 }: Props) {
  const t = await getTranslations('blog')
  const cover = post.coverImage && typeof post.coverImage === 'object' ? post.coverImage : null
  const imageUrl = getMediaUrl(cover)
  const date = post.publishedAt
    ? new Intl.DateTimeFormat(locale === 'cs' ? 'cs-CZ' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Europe/Prague',
      }).format(new Date(post.publishedAt))
    : null

  return (
    <Link
      href={{ pathname: '/blog/[slug]', params: { slug: post.slug! } }}
      className="group flex h-full flex-col"
    >
      <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${index % 2 ? 'bg-panel-butter' : 'bg-panel-sage'}`}>
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={cover?.alt || post.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            style={{ objectPosition: focalPosition(cover) }}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Illustration name={FALLBACK[index % FALLBACK.length]} className="h-24 w-24 text-ink" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl leading-snug text-ink group-hover:underline">{post.title}</h3>
        {date && post.publishedAt && (
          <time dateTime={post.publishedAt} className="mt-1 text-sm text-ink-muted">
            {date}
          </time>
        )}
        {post.excerpt && <p className="mt-2 line-clamp-3 leading-relaxed text-ink-muted">{post.excerpt}</p>}
        <span className="mt-3 font-heading text-sm font-bold text-leaf-ink">{t('readMore')} &rarr;</span>
      </div>
    </Link>
  )
}
