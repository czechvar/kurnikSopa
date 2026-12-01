type Props = {
  /** Which edge of the section the wave sits on. */
  edge: 'top' | 'bottom'
  /** Text colour class matching the neighbouring section, e.g. `text-ground`. */
  className?: string
}

/**
 * Hand-cut edge between two sections. Goes inside the coloured section, which
 * must be `relative`, and is painted in the neighbour's colour. The loose
 * strokes along the edge make it read as brushed rather than machine-cut.
 */
export function Wave({ edge, className = 'text-ground' }: Props) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute inset-x-0 block h-5 w-full md:h-9 ${
        edge === 'top' ? '-top-px rotate-180' : '-bottom-px'
      } ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 27C118 12 236 40 372 33S622 9 770 17s246 25 388 19 194-23 282-18v30H0z"
      />
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" d="M34 19c96-9 188 14 296 10" opacity=".7" />
        <path vectorEffect="non-scaling-stroke" d="M560 13c86-10 164-6 250 3" opacity=".55" />
        <path vectorEffect="non-scaling-stroke" d="M1010 30c118 4 214-22 392-19" opacity=".7" />
      </g>
    </svg>
  )
}
