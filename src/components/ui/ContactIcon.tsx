/** Solid 24×24 glyphs; cut-outs rely on the even-odd fill. */
const ICONS = {
  phone:
    'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z',
  chat: 'M4 4h16c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1H9l-4.3 3.7c-.6.5-1.7.1-1.7-.8V5c0-.6.4-1 1-1zm3 5v1.5h10V9zm0 3.5V14h7v-1.5z',
  mail: 'M4 5h16c.6 0 1 .4 1 1v.7l-9 5.6-9-5.6V6c0-.6.4-1 1-1zm-1 4.1V18c0 .6.4 1 1 1h16c.6 0 1-.4 1-1V9.1l-9 5.6z',
} as const

export type ContactIconName = keyof typeof ICONS

/** A contact channel on a yellow disc. Decorative: the label sits beside it. */
export function ContactIcon({ name, className = '' }: { name: ContactIconName; className?: string }) {
  return (
    <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-ink-deep ${className}`}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" focusable="false">
        <path fill="currentColor" fillRule="evenodd" d={ICONS[name]} />
      </svg>
    </span>
  )
}
