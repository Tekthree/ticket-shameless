type IconProps = { className?: string }

// Page palette from breakfast-club.module.css
const gold = '#ffd93b' // --acid
const goldDark = '#d9ae12'
const pink = '#ff9fe2' // --pink
const blue = '#43b3ec' // --blue
const lilac = '#b8a6ff' // --lilac
const cream = '#fff8ff' // --paper
const pinkDark = '#e27bc6'
const lilacDark = '#8f7ae6'
const grey = '#1e2648'

function Sparkle({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <path
      d={`M${x} ${y - 3.5 * s}v${7 * s}M${x - 3.5 * s} ${y}h${7 * s}`}
      stroke={c} strokeWidth={2.2} strokeLinecap="round"
    />
  )
}

export function LoftIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="18" y="8" width="30" height="48" rx="4" fill={pink} />
      <rect x="18" y="50" width="30" height="6" rx="2" fill={pinkDark} />
      <circle cx="33" cy="20" r="6" fill={grey} />
      <circle cx="33" cy="20" r="2" fill={pink} />
      <circle cx="33" cy="38" r="10" fill={grey} />
      <circle cx="33" cy="38" r="5" fill="#34406e" />
      <circle cx="33" cy="38" r="1.8" fill={pink} />
      <path d="M8 26v-9l6-2v9" fill="none" stroke={gold} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6.5" cy="26.5" r="2.4" fill={gold} />
      <circle cx="12.5" cy="24.5" r="2.4" fill={gold} />
      <Sparkle x={54} y={12} c={lilac} />
      <Sparkle x={10} y={44} c={lilac} s={0.8} />
      <circle cx="55" cy="48" r="2" fill="none" stroke={pink} strokeWidth="2" />
    </svg>
  )
}

export function RooftopIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M8 30q0-4 4-4h16q3 0 3 3v4q0 9-10 9h-3q-10 0-10-12z" fill={gold} />
      <path d="M56 30q0-4-4-4H36q-3 0-3 3v4q0 9 10 9h3q10 0 10-12z" fill={gold} />
      <path d="M28 29h8v3h-8z" fill={goldDark} />
      <path d="M12 30h16M12 34.5h15M14 39h10M36 30h16M37 34.5h15M40 39h10" stroke={cream} strokeWidth="2" strokeLinecap="round" opacity=".85" />
      <path d="M8 28L3 25M56 28l5-3" stroke={goldDark} strokeWidth="3" strokeLinecap="round" />
      <path d="M32 10v6M18 13l3 4.5M46 13l-3 4.5M32 48v6M20 50l2.5-4M44 50l-2.5-4" stroke={pink} strokeWidth="2.4" strokeLinecap="round" />
      <Sparkle x={8} y={14} c={lilac} s={0.8} />
      <circle cx="57" cy="14" r="2" fill="none" stroke={lilac} strokeWidth="2" />
    </svg>
  )
}

export function GalleryIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="12" y="14" width="34" height="40" rx="2.5" fill={lilac} transform="rotate(-10 30 34)" />
      <g transform="rotate(8 34 32)">
        <rect x="18" y="10" width="34" height="40" rx="2.5" fill={cream} />
        <rect x="22" y="14" width="26" height="24" rx="1" fill={lilacDark} />
        <circle cx="42" cy="20" r="3.2" fill={gold} />
        <path d="M22 38l9-11 6 7 4-4 7 8z" fill={pink} />
        <path d="M28 44h14" stroke={lilac} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <Sparkle x={8} y={10} c={pink} />
      <Sparkle x={57} y={56} c={gold} s={0.8} />
      <circle cx="58" cy="10" r="2" fill="none" stroke={blue} strokeWidth="2" />
    </svg>
  )
}
