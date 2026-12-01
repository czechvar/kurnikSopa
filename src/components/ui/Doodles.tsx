type Props = { className?: string }

/** Angle of each ray from straight up, in degrees, and how long it is. */
const RAYS: Record<'small' | 'large', Array<[angle: number, length: number]>> = {
  small: [
    [-48, 20],
    [-8, 26],
    [32, 22],
  ],
  large: [
    [-78, 18],
    [-50, 22],
    [-22, 25],
    [6, 25],
    [34, 22],
  ],
}

/** A little burst of brush strokes. Colour comes from a text-* class. */
export function Burst({ size = 'small', className = '' }: Props & { size?: 'small' | 'large' }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={`pointer-events-none ${className}`}>
      <g fill="currentColor" transform="translate(32 54)">
        {RAYS[size].map(([angle, length]) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d={`M-1.4 -18C-2.8 ${-22 - length / 2} -2.2 ${-18 - length} 0 ${-20 - length}C2.4 ${-18 - length} 3 ${-22 - length / 2} 1.6 -18C1.2 -16.4 -.9 -16.4 -1.4 -18z`}
          />
        ))}
      </g>
    </svg>
  )
}

/** Where each grain lies, and how it is turned. */
const GRAINS: Array<[x: number, y: number, angle: number]> = [
  [12, 30, 20], [30, 12, 70], [34, 38, -30], [52, 24, 10], [58, 52, 55],
  [74, 14, -20], [80, 40, 80], [22, 58, -60], [42, 70, 15], [94, 26, 35],
  [98, 58, -45], [70, 72, 5], [108, 42, 65],
]

/** Scattered grain. Colour comes from a text-* class. */
export function Grain({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 120 84" aria-hidden="true" focusable="false" className={`pointer-events-none ${className}`}>
      <g fill="currentColor">
        {GRAINS.map(([x, y, angle]) => (
          <path
            key={`${x}-${y}`}
            transform={`translate(${x} ${y}) rotate(${angle})`}
            d="M0 -5.5C2.6 -3 2.6 3 0 5.5C-2.6 3 -2.6 -3 0 -5.5z"
          />
        ))}
      </g>
    </svg>
  )
}

/** Rolling fields, the stand-in for a landscape photo on green. */
export function Hills({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none ${className}`}
    >
      <g className="fill-leaf">
        <path opacity=".14" d="M0 150C180 84 330 96 520 142s340 24 520-30 300-42 400 2v206H0z" />
        <path opacity=".16" d="M0 214C160 160 350 226 560 196s380-76 560-34 220 38 320 10v148H0z" />
        <path opacity=".2" d="M0 268c220-52 420 22 640-4s420-66 800-18v74H0z" />
      </g>
      <g fill="none" className="stroke-leaf" strokeWidth="2" opacity=".28">
        <path d="M60 320c90-26 190-40 300-44M190 320c80-18 150-28 240-32M330 320c60-10 120-18 190-22" />
        <path d="M1380 320c-80-30-190-48-320-52M1240 320c-70-20-150-32-240-36M1090 320c-60-12-110-18-170-22" />
      </g>
    </svg>
  )
}
