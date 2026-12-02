import { getTranslations } from 'next-intl/server'
import { Burst } from './Doodles'
import { Wave } from './Wave'

/** Ordering and cash pickup in two boxes across a yellow band. */
export async function HowToOrder() {
  const t = await getTranslations('howTo')
  const boxes = [
    { title: t('orderTitle'), body: t('orderBody') },
    { title: t('pickupTitle'), body: t('pickupBody') },
  ]
  return (
    <section className="relative mb-16 bg-accent px-5 py-14 md:px-6 md:py-16">
      <Wave edge="top" />
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:gap-10">
        {boxes.map((box) => (
          <div key={box.title} className="relative rounded-2xl bg-ink p-6 text-ground md:p-8">
            <Burst className="absolute -left-6 -top-9 hidden h-14 w-14 -rotate-[38deg] text-ink sm:block" />
            <h2 className="text-xl text-accent">{box.title}</h2>
            <p className="mt-2 leading-relaxed">{box.body}</p>
          </div>
        ))}
      </div>
      <Wave edge="bottom" />
    </section>
  )
}
