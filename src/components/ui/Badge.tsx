import type { ReactNode } from 'react'

/** Yellow pill. Text is ink-deep — yellow is never a text colour. */
export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink-deep ${className}`}
    >
      {children}
    </span>
  )
}
