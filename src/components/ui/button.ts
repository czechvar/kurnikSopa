export type ButtonVariant = 'primary' | 'dark' | 'outline'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 text-center font-heading font-bold transition-colors disabled:opacity-60 disabled:cursor-not-allowed'

const VARIANTS: Record<ButtonVariant, string> = {
  // Yellow is a fill only — text on it is always ink-deep.
  primary: 'bg-accent border-accent text-ink-deep hover:bg-accent-strong hover:border-accent-strong',
  // For yellow surfaces, where a primary button would vanish.
  dark: 'bg-ink border-ink text-ground hover:bg-ink-deep hover:border-ink-deep',
  outline: 'bg-transparent border-ink text-ink hover:bg-ground-sunken',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5',
  lg: 'px-8 py-3.5',
}

/**
 * Class string for a button-looking element. A function rather than a
 * component so <button>, <a> and next-intl's <Link> all use it unchanged.
 */
export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra?: string,
): string {
  return [BASE, VARIANTS[variant], SIZES[size], extra].filter(Boolean).join(' ')
}
