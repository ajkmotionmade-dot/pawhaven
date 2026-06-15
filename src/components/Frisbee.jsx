import { motion } from 'framer-motion'

export default function Frisbee({ spinning = true, caught = false, scale = 1 }) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      width={72 * scale}
      style={{ overflow: 'visible' }}
      animate={spinning && !caught
        ? { rotate: 360, transition: { duration: 0.6, repeat: Infinity, ease: 'linear' } }
        : caught
        ? { scale: [1, 1.4, 1.1], transition: { duration: 0.4 } }
        : { rotate: 0 }
      }
    >
      {/* Frisbee disc */}
      <ellipse cx="40" cy="44" rx="38" ry="12" fill="#1A3A6A" opacity={0.3} />
      <ellipse cx="40" cy="40" rx="38" ry="13" fill="#2563EB" />
      <ellipse cx="40" cy="36" rx="38" ry="13" fill="#3B82F6" />
      <ellipse cx="40" cy="36" rx="30" ry="9" fill="#2563EB" />
      <ellipse cx="40" cy="32" rx="30" ry="9" fill="#60A5FA" />
      <ellipse cx="40" cy="32" rx="18" ry="5" fill="#2563EB" />
      <ellipse cx="40" cy="30" rx="18" ry="5" fill="#93C5FD" />
      {/* shine */}
      <ellipse cx="30" cy="28" rx="7" ry="3" fill="rgba(255,255,255,0.5)" transform="rotate(-20 30 28)" />
    </motion.svg>
  )
}
