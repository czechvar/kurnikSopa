type Props = {
  eyebrow?: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  /** On a dark ground: white heading, yellow handwriting. */
  onDark?: boolean
  className?: string
}

/** Handwritten eyebrow, heading and an optional one-line lead. */
export function SectionHeading({ eyebrow, title, lead, align = 'center', onDark = false, className = '' }: Props) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}>
      {eyebrow && <p className={`eyebrow ${onDark ? 'text-accent' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-1 text-3xl leading-tight md:text-4xl ${onDark ? 'text-ground' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-3 text-lg ${onDark ? 'text-panel-sage' : 'text-ink-muted'}`}>{lead}</p>}
    </div>
  )
}
