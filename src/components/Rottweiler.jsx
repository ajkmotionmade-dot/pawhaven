import { motion } from 'framer-motion'

const LEG = { duration: 0.32, repeat: Infinity, ease: 'linear' }
const legRun = (phase) => ({
  rotate: [30 + phase, -30 + phase, 30 + phase],
  transition: LEG,
})
const legIdle = { rotate: 0, transition: { duration: 0.3 } }

export default function Rottweiler({ running = true, caught = false, scale = 1 }) {
  const anim = running && !caught ? legRun : legIdle
  const bl1 = running && !caught ? legRun(0)  : legIdle
  const bl2 = running && !caught ? legRun(-15) : legIdle
  const fl1 = running && !caught ? legRun(18)  : legIdle
  const fl2 = running && !caught ? legRun(3)   : legIdle

  return (
    <motion.svg
      viewBox="0 0 240 135"
      width={200 * scale}
      style={{ overflow: 'visible' }}
      animate={caught ? { y: [-0, -18, -10, -14], transition: { duration: 0.5, ease: 'easeOut' } } : {}}
    >
      {/* TAIL — short docked rottweiler */}
      <path d="M24 80 C14 68 10 54 16 48 C22 42 28 50 26 62 C24 72 24 78 24 80Z"
            fill="#1C1C1C" />
      <ellipse cx="15" cy="46" rx="7" ry="4.5" fill="#C88A10"
               transform="rotate(-25 15 46)" />

      {/* BACK LEG 2 — far */}
      <motion.g
        animate={bl2}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 0%', originX: '50%', originY: '0%' }}
      >
        <rect x="62" y="95" width="13" height="26" rx="6.5" fill="#252525" />
        <ellipse cx="68" cy="122" rx="10" ry="5" fill="#C88A10" opacity={0.85} />
      </motion.g>

      {/* BACK LEG 1 — near */}
      <motion.g
        animate={bl1}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
      >
        <rect x="46" y="92" width="15" height="28" rx="7.5" fill="#1C1C1C" />
        <rect x="50" y="95" width="5" height="24" rx="2.5" fill="#2E2E2E" opacity={0.7} />
        <ellipse cx="53" cy="121" rx="11" ry="5.5" fill="#C88A10" />
      </motion.g>

      {/* BODY */}
      <path
        d="M22 84 C22 60 42 44 68 42 L152 42 C178 42 194 56 196 78 C198 100 176 106 148 108 C104 110 44 108 28 100 C22 96 22 90 22 84Z"
        fill="#1C1C1C"
      />
      {/* dorsal shine */}
      <path
        d="M68 42 L152 42 C174 42 190 54 195 74 C184 52 164 44 146 44 C112 44 80 44 68 42Z"
        fill="#2E2E2E"
      />
      {/* belly shadow */}
      <path
        d="M28 100 C50 110 104 112 148 110 C176 108 196 100 198 88 C188 100 164 106 140 108 C96 110 50 108 28 100Z"
        fill="#111111" opacity={0.5}
      />

      {/* CHEST TAN */}
      <ellipse cx="190" cy="88" rx="10" ry="18" fill="#C88A10" />

      {/* FRONT LEG 2 — far */}
      <motion.g
        animate={fl2}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
      >
        <rect x="154" y="95" width="13" height="26" rx="6.5" fill="#252525" />
        <ellipse cx="160" cy="122" rx="10" ry="5" fill="#C88A10" opacity={0.85} />
      </motion.g>

      {/* FRONT LEG 1 — near */}
      <motion.g
        animate={fl1}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}
      >
        <rect x="168" y="92" width="15" height="28" rx="7.5" fill="#1C1C1C" />
        <rect x="172" y="95" width="5" height="24" rx="2.5" fill="#2E2E2E" opacity={0.7} />
        <ellipse cx="175" cy="121" rx="11" ry="5.5" fill="#C88A10" />
      </motion.g>

      {/* NECK */}
      <path
        d="M182 78 C190 62 202 50 212 48 C222 46 228 52 226 62 C224 70 212 72 202 70 C192 68 180 74 182 78Z"
        fill="#1C1C1C"
      />

      {/* COLLAR — red */}
      <path
        d="M184 72 C192 65 210 65 220 72 C218 78 208 82 196 80 C186 78 183 76 184 72Z"
        fill="#8B0000"
      />
      {/* Dog tag */}
      <circle cx="201" cy="80" r="5" fill="#C8A020" />
      <text x="201" y="83.5" textAnchor="middle" fontSize="5" fill="#7A5800" fontWeight="bold">🐾</text>

      {/* EAR */}
      <path
        d="M200 40 C206 26 218 20 228 22 C236 24 236 34 226 40 C218 38 208 36 200 40Z"
        fill="#1C1C1C"
      />

      {/* HEAD */}
      <ellipse cx="210" cy="58" rx="32" ry="30" fill="#1C1C1C" />
      <ellipse cx="210" cy="52" rx="28" ry="18" fill="#2A2A2A" opacity={0.6} />

      {/* EYEBROW SPOTS — classic rottweiler */}
      <ellipse cx="198" cy="46" rx="7" ry="4" fill="#C88A10" />
      <ellipse cx="218" cy="44" rx="7" ry="4" fill="#C88A10" />

      {/* CHEEK PATCHES */}
      <ellipse cx="198" cy="64" rx="8" ry="7" fill="#C88A10" opacity={0.82} />
      <ellipse cx="218" cy="62" rx="7" ry="6" fill="#C88A10" opacity={0.82} />

      {/* MUZZLE */}
      <path
        d="M228 58 C236 52 250 52 256 60 C262 68 260 82 252 86 C242 90 228 84 226 74 C224 66 224 60 228 58Z"
        fill="#242424"
      />
      {/* muzzle lighter area */}
      <ellipse cx="242" cy="68" rx="14" ry="10" fill="#C88A10" opacity={0.18} />

      {/* NOSE */}
      <ellipse cx="254" cy="60" rx="8" ry="6" fill="#0A0A0A" />
      <ellipse cx="249" cy="57" rx="3" ry="2" fill="rgba(255,255,255,0.28)" />

      {/* MOUTH */}
      <path d="M228 78 Q238 90 250 86" stroke="#1A0A04" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* TONGUE — panting */}
      <path
        d="M230 80 Q238 96 246 90 C252 86 252 76 246 72 C242 80 236 94 230 82Z"
        fill="#E05555"
      />
      <line x1="238" y1="86" x2="238" y2="95" stroke="#B83333" strokeWidth="2.2" strokeLinecap="round" />

      {/* EYE */}
      <circle cx="212" cy="58" r="9" fill="#180A02" />
      <circle cx="212" cy="58" r="5.5" fill="#2A1806" />
      <circle cx="212" cy="58" r="3" fill="#0A0402" />
      <circle cx="215" cy="53" r="2.8" fill="white" opacity={0.9} />
      <circle cx="208" cy="62" r="1.4" fill="white" opacity={0.35} />
    </motion.svg>
  )
}
