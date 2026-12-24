import { useId, type ReactNode } from 'react'
import type { MissionId } from '@/lib/client/local-progress'

export type PatchName = MissionId | 'passeport' | 'parents' | 'sources' | 'confidentialite'

const INK = '#1C1B2E'
const PAPER = '#FBF6EC'
const SUN = '#FF8A3D'
const GOLD = '#FFC24B'
const STAR = '#8EC5FF'
const NEBULA = '#C4B5FD'
const AURORA = '#5BE3A4'
const RUST = '#C8552B'

type Patch = {
  /** Thread colour of the embroidered edge. */
  rim: string
  field: string
  /** Drawn inside the patch. */
  scene: ReactNode
  /** Drawn on top, free to cross the embroidered edge. */
  front?: ReactNode
}

const line = { stroke: INK, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Stars({ at }: { at: Array<[number, number, number?]> }) {
  return <>{at.map(([x, y, r = 2.5]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={PAPER} />)}</>
}

function hexagon(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI / 3) * index
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`
  }).join(' ')
}

// Webb's main mirror: 18 hexagons around an empty centre.
const WEBB_MIRROR = Array.from({ length: 5 }, (_, column) => column - 2).flatMap(q =>
  Array.from({ length: 5 }, (_, row) => row - 2)
    .filter(r => Math.abs(q + r) <= 2 && !(q === 0 && r === 0))
    .map(r => ({ x: 120 + q * 22.5, y: 104 + (r + q / 2) * 26 })))

const PATCHES: Record<PatchName, Patch> = {
  soleil: {
    rim: SUN, field: '#2A1F4E',
    scene: <>
      <Stars at={[[62, 82], [184, 160, 3], [58, 158], [92, 52]]} />
      <path d="M120 58v-16M120 198v-16M50 126h16M174 126h16M70 76l12 12M158 164l12 12M70 176l12-12M158 88l12-12" stroke={GOLD} strokeWidth="9" strokeLinecap="round" />
      <circle cx="120" cy="126" r="45" fill={GOLD} {...line} />
      <path d="M92 118q10-22 32-22" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
      <circle cx="132" cy="140" r="7" fill={SUN} /><circle cx="110" cy="148" r="4.5" fill={SUN} /><circle cx="146" cy="120" r="4" fill={SUN} />
    </>,
    front: <>
      <path d="M143 90C146 34 216 58 162 113" stroke={INK} strokeWidth="17" strokeLinecap="round" />
      <path d="M143 90C146 34 216 58 162 113" stroke={SUN} strokeWidth="8" strokeLinecap="round" />
    </>,
  },
  planetes: {
    rim: NEBULA, field: '#1B2550',
    scene: <>
      <Stars at={[[70, 76], [172, 60, 3], [184, 168], [96, 190, 3]]} />
      <circle cx="74" cy="172" r="13" fill={STAR} {...line} />
      <circle cx="166" cy="82" r="9" fill={RUST} {...line} />
    </>,
    front: <>
      <ellipse cx="120" cy="120" rx="104" ry="27" transform="rotate(-20 120 120)" stroke={INK} strokeWidth="19" />
      <ellipse cx="120" cy="120" rx="104" ry="27" transform="rotate(-20 120 120)" stroke={GOLD} strokeWidth="9" />
      <circle cx="120" cy="120" r="46" fill={SUN} {...line} />
      <path d="M80 104q42 10 80-10" stroke="#FFD9B8" strokeWidth="7" strokeLinecap="round" />
      <g transform="rotate(-20 120 120)">
        <path d="M16 120a104 27 0 0 0 208 0" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d="M16 120a104 27 0 0 0 208 0" stroke={GOLD} strokeWidth="9" strokeLinecap="round" />
      </g>
    </>,
  },
  mars: {
    rim: RUST, field: '#F2A97E',
    scene: <>
      <circle cx="166" cy="78" r="13" fill={PAPER} />
      <path d="M20 150q40-34 78-12t118-14v106H20z" fill="#D9713F" />
      <path d="M20 176q60-16 104-4t100-6v60H20z" fill={RUST} />
      <ellipse cx="66" cy="194" rx="15" ry="5" fill="#9C3C1B" /><ellipse cx="172" cy="200" rx="20" ry="6" fill="#9C3C1B" />
    </>,
    front: <>
      <path d="M132 128V80" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M132 128V80" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      <rect x="112" y="60" width="42" height="24" rx="7" fill={PAPER} {...line} /><circle cx="126" cy="72" r="5" fill={INK} /><circle cx="142" cy="72" r="5" fill={INK} />
      <path d="M74 134l-22-20" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <rect x="70" y="122" width="96" height="28" rx="8" fill={PAPER} {...line} />
      <path d="M84 136h30" stroke={SUN} strokeWidth="6" strokeLinecap="round" />
      <path d="M80 156h78" {...line} />
      {[78, 119, 160].map(x => <g key={x}><circle cx={x} cy="170" r="15" fill="#45425A" {...line} /><circle cx={x} cy="170" r="4" fill={PAPER} /></g>)}
    </>,
  },
  asteroides: {
    rim: '#A9B3D6', field: '#141D42',
    scene: <>
      <Stars at={[[62, 104], [178, 172, 3], [150, 50], [88, 60, 3]]} />
      <path d="M26 200Q120 196 214 66" stroke={STAR} strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
      <circle cx="68" cy="176" r="20" fill="#3B82F6" {...line} /><path d="M56 170q10-8 16 2t12 0" stroke={AURORA} strokeWidth="6" strokeLinecap="round" />
    </>,
    front: <>
      <path d="M104 84l30-22 38 8 24 32-8 38-34 20-38-10-20-30z" fill="#9A8F86" {...line} />
      <path d="M110 88l26-17 20 4" stroke="#C9BFB4" strokeWidth="6" strokeLinecap="round" />
      <circle cx="140" cy="108" r="13" fill="#6F655E" {...line} strokeWidth={4} /><circle cx="172" cy="128" r="8" fill="#6F655E" {...line} strokeWidth={4} /><circle cx="126" cy="138" r="6" fill="#6F655E" />
    </>,
  },
  meteorites: {
    rim: GOLD, field: '#24315F',
    scene: <>
      <Stars at={[[64, 78], [104, 58, 3], [56, 124], [184, 142]]} />
      <path d="M20 184q100-34 200 0v50H20z" fill="#3F8B5B" /><path d="M20 184q100-34 200 0" {...line} />
      <path d="M44 192l10-20 10 20zM168 190l10-20 10 20z" fill="#5BA777" />
    </>,
    front: <>
      <path d="M226 26L108 122q-14 16 0 30t30-2z" fill={SUN} {...line} />
      <path d="M190 66l-70 62q-8 10 0 17t17-2z" fill={GOLD} />
      <path d="M94 128l18-10 18 8 4 18-12 16-20-2-12-14z" fill="#6F655E" {...line} /><circle cx="110" cy="138" r="5" fill="#45425A" />
    </>,
  },
  iss: {
    rim: STAR, field: '#141D42',
    scene: <>
      <Stars at={[[66, 70], [168, 58, 3], [112, 48], [58, 112]]} />
      <circle cx="120" cy="262" r="104" fill="#2F6FD6" {...line} />
      <path d="M70 186q22-14 36 0t34-6q18-6 34 10" stroke={AURORA} strokeWidth="10" strokeLinecap="round" />
    </>,
    front: <g transform="rotate(-14 120 112)">
      <path d="M28 112h184" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M28 112h184" stroke="#C9D1EE" strokeWidth="6" strokeLinecap="round" />
      {[20, 54, 160, 194].map(x => <g key={x}><rect x={x} y="68" width="26" height="88" rx="4" fill={GOLD} {...line} /><path d={`M${x + 13} 70v84M${x + 3} 92h20M${x + 3} 132h20`} stroke="#B4701A" strokeWidth="3" /></g>)}
      <rect x="92" y="96" width="56" height="32" rx="14" fill={PAPER} {...line} /><rect x="108" y="78" width="24" height="68" rx="11" fill={PAPER} {...line} /><circle cx="120" cy="112" r="7" fill={STAR} />
    </g>,
  },
  missions: {
    rim: SUN, field: '#1B2550',
    scene: <>
      <Stars at={[[64, 86], [182, 104, 3], [70, 134], [174, 62]]} />
      <path d="M52 214q-6-26 20-28 6-22 30-14 18-16 36 0 24-8 30 14 26 2 20 28z" fill={PAPER} {...line} />
    </>,
    front: <>
      <path d="M104 146q16 54 32 0z" fill={GOLD} {...line} />
      <path d="M96 112l-24 28 2 20 26-18zM144 112l24 28-2 20-26-18z" fill={SUN} {...line} />
      <path d="M120 14c26 24 32 62 24 132H96C88 76 94 38 120 14z" fill={PAPER} {...line} />
      <path d="M120 14c11 10 18 22 22 36H98c4-14 11-26 22-36z" fill={SUN} {...line} />
      <circle cx="120" cy="82" r="13" fill={STAR} {...line} />
    </>,
  },
  jwst: {
    rim: NEBULA, field: '#1F1A45',
    scene: <>
      <Stars at={[[58, 96], [184, 84, 3], [70, 62], [172, 176]]} />
      <path d="M40 184l80-22 80 22-80 20z" fill={NEBULA} {...line} /><path d="M58 184l62-15 62 15" stroke="#8E7BD8" strokeWidth="4" strokeLinejoin="round" />
    </>,
    front: <>
      <path d="M120 164v-20" stroke={INK} strokeWidth="9" />
      {WEBB_MIRROR.map(({ x, y }) => <polygon key={`${x}-${y}`} points={hexagon(x, y, 14.5)} fill={GOLD} stroke={INK} strokeWidth="4" strokeLinejoin="round" />)}
      <path d="M72 128L120 96 168 128M120 96V50" stroke={INK} strokeWidth="4" strokeLinecap="round" /><circle cx="120" cy="96" r="8" fill={PAPER} stroke={INK} strokeWidth="4" />
    </>,
  },
  ciel: {
    rim: STAR, field: '#16204A',
    scene: <>
      <Stars at={[[60, 142], [192, 116], [92, 62, 3]]} />
      <path d="M20 196q46-30 92-10t110-14v70H20z" fill="#0E1430" /><path d="M20 196q46-30 92-10t110-14" {...line} />
      <path d="M160 38a30 30 0 1 0 30 43 24 24 0 0 1-30-43z" fill={GOLD} {...line} />
      <path d="M48 106l26-10 22 14 20 18 4 28 38 2 8-30-50 0" stroke={STAR} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {[[48, 106], [74, 96], [96, 110], [116, 128], [120, 156], [158, 158], [166, 128]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6.5" fill={PAPER} stroke={INK} strokeWidth="3" />)}
    </>,
  },
  'photo-du-jour': {
    rim: AURORA, field: '#1B2550',
    scene: <Stars at={[[66, 74], [178, 70, 3], [74, 190], [168, 190, 3], [120, 48]]} />,
    front: <>
      <path d="M88 84l8-18h48l8 18z" fill={SUN} {...line} />
      <rect x="46" y="82" width="148" height="96" rx="18" fill={PAPER} {...line} />
      <circle cx="120" cy="130" r="38" fill="#2A1F4E" {...line} />
      <path d="M120 130c4-12 22-8 20 6-2 16-28 20-38 6-10-18 8-36 26-34" stroke={NEBULA} strokeWidth="6" strokeLinecap="round" /><circle cx="120" cy="130" r="6" fill={GOLD} />
      <circle cx="176" cy="100" r="6" fill={AURORA} stroke={INK} strokeWidth="4" />
    </>,
  },
  exoplanetes: {
    rim: GOLD, field: '#1F1A45',
    scene: <>
      <Stars at={[[62, 70], [184, 70, 3], [58, 164], [186, 166]]} />
      <circle cx="120" cy="112" r="52" fill={GOLD} {...line} /><path d="M86 104q6-24 28-26" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
    </>,
    front: <>
      <path d="M18 142q100 46 204-22" stroke={PAPER} strokeWidth="4" strokeDasharray="3 10" strokeLinecap="round" />
      <circle cx="146" cy="154" r="22" fill="#3B82F6" {...line} /><path d="M134 148q10-6 18 2t10-2M132 162q12-4 20 2" stroke={AURORA} strokeWidth="5" strokeLinecap="round" />
    </>,
  },
  actualites: {
    rim: AURORA, field: '#1B2550',
    scene: <>
      <Stars at={[[62, 82], [94, 56, 3], [186, 148], [60, 130]]} />
      <path d="M20 192q100-20 200 0v40H20z" fill="#3F8B5B" /><path d="M20 192q100-20 200 0" {...line} />
    </>,
    front: <>
      <path d="M104 144l-22 48h56l-18-46z" fill="#A9B3D6" {...line} />
      <path d="M66 84a56 56 0 0 0 86 66z" fill={PAPER} {...line} />
      <path d="M108 118l32-28" {...line} strokeWidth={7} /><circle cx="143" cy="87" r="9" fill={SUN} {...line} />
      <path d="M150 58q20 4 24 24M154 34q40 6 46 46" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M150 58q20 4 24 24M154 34q40 6 46 46" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
    </>,
  },
  quiz: {
    rim: NEBULA, field: '#24315F',
    scene: <Stars at={[[62, 92], [180, 84, 3], [70, 160, 3], [178, 162], [122, 44]]} />,
    front: <>
      <path d="M84 92q0-36 38-36t38 34q0 20-22 30-16 8-16 26" stroke={INK} strokeWidth="32" strokeLinecap="round" /><path d="M84 92q0-36 38-36t38 34q0 20-22 30-16 8-16 26" stroke={GOLD} strokeWidth="21" strokeLinecap="round" />
      <path d="M88 192q48 14 70-14" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <circle cx="122" cy="184" r="18" fill={SUN} {...line} /><path d="M88 192q40 14 70-14" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
    </>,
  },
  solarbot: {
    rim: STAR, field: '#24315F',
    scene: <Stars at={[[60, 92], [182, 82, 3], [92, 54], [58, 150, 3]]} />,
    front: <>
      <path d="M120 74V48" {...line} strokeWidth={7} /><circle cx="120" cy="42" r="10" fill={GOLD} {...line} />
      <rect x="46" y="104" width="20" height="40" rx="9" fill={STAR} {...line} /><rect x="174" y="104" width="20" height="40" rx="9" fill={STAR} {...line} />
      <rect x="62" y="72" width="116" height="100" rx="30" fill={SUN} {...line} /><rect x="78" y="90" width="84" height="58" rx="20" fill={INK} />
      <circle cx="102" cy="114" r="8" fill={PAPER} /><circle cx="138" cy="114" r="8" fill={PAPER} /><path d="M106 131q14 11 28 0" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      <path d="M88 196q0-22 32-22t32 22" fill={PAPER} {...line} />
    </>,
  },
  passeport: {
    rim: GOLD, field: '#1B2550',
    scene: <Stars at={[[58, 104], [184, 96, 3], [66, 158, 3], [120, 44]]} />,
    front: <g transform="rotate(-8 120 120)">
      <rect x="72" y="54" width="96" height="132" rx="12" fill={SUN} {...line} /><path d="M86 56v128" stroke="#B4501A" strokeWidth="5" />
      <circle cx="128" cy="108" r="22" fill="#24315F" {...line} /><path d="M100 118q30 6 58-22" stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d="M100 118q30 6 58-22" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M108 152h40M116 166h24" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
    </g>,
  },
  parents: {
    rim: AURORA, field: '#24315F',
    scene: <>
      <Stars at={[[64, 78], [182, 88, 3], [126, 46]]} />
      <path d="M20 196q100-30 200 0v40H20z" fill={NEBULA} /><path d="M20 196q100-30 200 0" {...line} />
    </>,
    front: <>
      <path d="M58 196q0-44 38-44t38 44zM128 200q0-30 28-30t28 30z" fill={PAPER} {...line} />
      <circle cx="96" cy="112" r="42" fill={PAPER} {...line} /><ellipse cx="96" cy="115" rx="29" ry="25" fill="#1B2550" {...line} strokeWidth={4} />
      <circle cx="157" cy="146" r="30" fill={PAPER} {...line} /><ellipse cx="157" cy="148" rx="20" ry="17" fill="#1B2550" {...line} strokeWidth={4} />
      {[[87, 113], [106, 113], [151, 146], [164, 146]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill={PAPER} />)}
      <path d="M88 125q8 7 16 0M151 156q6 5 12 0" stroke={PAPER} strokeWidth="4" strokeLinecap="round" />
    </>,
  },
  sources: {
    rim: STAR, field: '#1B2550',
    scene: <Stars at={[[60, 120], [184, 84, 3], [80, 180], [180, 130], [120, 44]]} />,
    front: <>
      <path d="M140 146l48 48" stroke={INK} strokeWidth="28" strokeLinecap="round" /><path d="M146 152l42 42" stroke={SUN} strokeWidth="17" strokeLinecap="round" />
      <circle cx="106" cy="110" r="50" fill={PAPER} {...line} /><circle cx="106" cy="110" r="37" fill="#24315F" {...line} />
      <path d="M106 84l7 17 18 2-14 12 4 18-15-10-15 10 4-18-14-12 18-2z" fill={GOLD} {...line} strokeWidth={4} />
    </>,
  },
  confidentialite: {
    rim: AURORA, field: '#1B2550',
    scene: <Stars at={[[62, 90], [182, 92, 3], [66, 168, 3], [180, 166]]} />,
    front: <>
      <path d="M88 116V88q0-32 32-32t32 32v28" stroke={INK} strokeWidth="25" /><path d="M88 116V88q0-32 32-32t32 32v28" stroke={PAPER} strokeWidth="14" />
      <rect x="66" y="106" width="108" height="82" rx="18" fill={GOLD} {...line} /><circle cx="120" cy="140" r="11" fill={INK} /><path d="M120 146v18" stroke={INK} strokeWidth="9" strokeLinecap="round" />
    </>,
  },
}

type MissionPatchProps = {
  name: PatchName
  size?: number
  className?: string
}

/** Embroidered mission patch: it opens each page and is the stamp a child collects in the passport. Always decorative, next to its name. */
export default function MissionPatch({ name, size, className }: MissionPatchProps) {
  const clipId = useId()
  const { rim, field, scene, front } = PATCHES[name]
  return (
    <svg className={className ? `mission-patch ${className}` : 'mission-patch'} width={size} height={size} viewBox="0 0 240 240" fill="none" aria-hidden="true" data-patch={name}>
      <clipPath id={clipId}><circle cx="120" cy="120" r="90" /></clipPath>
      <circle cx="120" cy="120" r="117" fill={PAPER} />
      <circle cx="120" cy="120" r="111" fill={INK} />
      <circle cx="120" cy="120" r="100" stroke={rim} strokeWidth="14" />
      <circle cx="120" cy="120" r="100" stroke={INK} strokeOpacity="0.28" strokeWidth="14" strokeDasharray="1.6 4.7" />
      <circle cx="120" cy="120" r="91" fill={field} />
      <g clipPath={`url(#${clipId})`}>{scene}</g>
      <circle cx="120" cy="120" r="91" stroke={INK} strokeWidth="5" />
      {front}
    </svg>
  )
}
