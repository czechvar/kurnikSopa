import { getTranslations } from 'next-intl/server'
import { Burst } from './Doodles'

// Figures are data, not copy: the labels are translated, the numbers are not.
const STATS = [
  { value: '2018', label: 'since' },
  { value: '6 ha', label: 'area' },
  { value: '5×', label: 'batches' },
  { value: '100 %', label: 'gmo' },
] as const

/** The farm in four numbers, each on a green egg. */
export async function FarmStats({ className = '' }: { className?: string }) {
  const t = await getTranslations('about')
  return (
    <dl className={`grid grid-cols-2 justify-items-center gap-x-4 gap-y-10 md:grid-cols-4 ${className}`}>
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          className={`relative flex aspect-[11/12] w-36 flex-col-reverse items-center justify-center bg-ink px-4 text-center text-ground sm:w-44 ${
            i % 2 ? 'shape-egg-alt' : 'shape-egg'
          }`}
        >
          <Burst className="absolute -left-4 -top-6 h-12 w-12 -rotate-12 text-accent" />
          <dt className="mt-1 text-sm leading-snug text-panel-sage">{t(`stats.${stat.label}`)}</dt>
          <dd className="font-heading text-3xl font-bold sm:text-4xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
