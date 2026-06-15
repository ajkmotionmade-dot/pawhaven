import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import Rottweiler from './Rottweiler'
import Frisbee from './Frisbee'

const COPY = [
  { progress: 0.05, headline: "Australia's Happiest Pet Store", sub: "Premium food, toys & care — delivered to your door." },
  { progress: 0.35, headline: "Vet-Approved Nutrition", sub: "Every product reviewed by certified animal nutritionists." },
  { progress: 0.60, headline: "Same-Day Delivery", sub: "Order before 2pm and it arrives tonight. Guaranteed." },
]

export default function ScrollHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const [phase, setPhase] = useState(0)
  const [caught, setCaught] = useState(false)
  const [revealed, setRevealed] = useState(false)

  // Dog runs left → right, stops at 72vw when it catches frisbee
  const dogX = useTransform(
    scrollYProgress,
    [0, 0.01, 0.78, 0.86, 1],
    ['-240px', '4vw', '66vw', '66vw', '66vw']
  )
  // Frisbee flies ahead of dog, then lands back at catch point
  const frisbeeX = useTransform(
    scrollYProgress,
    [0, 0.01, 0.72, 0.84, 1],
    ['-100px', '22vw', '86vw', '66vw', '66vw']
  )
  const frisbeeY = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55, 0.72, 0.84, 1],
    ['10px', '-60px', '-20px', '-80px', '6px', '6px']
  )

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = COPY.slice().reverse().findIndex(c => v >= c.progress)
    if (idx !== -1) setPhase(COPY.length - 1 - idx)
    const nowCaught = v >= 0.82
    if (nowCaught !== caught) setCaught(nowCaught)
    if (v >= 0.88 && !revealed) setRevealed(true)
    if (v < 0.88 && revealed) setRevealed(false)
  })

  const currentCopy = COPY[phase]

  return (
    <div ref={ref} style={{ height: '500vh', position: 'relative' }}>
      {/* Sticky viewport */}
      <div className="hero-sticky">
        {/* Background radial glow */}
        <div className="hero-bg-glow" />

        {/* Copy block */}
        <div className="hero-copy">
          <AnimatePresence mode="wait">
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45 }}
            >
              <div className="hero-badge">
                <span className="badge-dot" />
                Free delivery on orders over $49
              </div>
              <h1 className="hero-h1">{currentCopy.headline}</h1>
              <p className="hero-sub">{currentCopy.sub}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="hero-cta-block"
              >
                <a href="#cta" className="btn-primary">Claim 20% Off →</a>
                <a href="#products" className="btn-ghost">Browse Products</a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scroll hint */}
        <AnimatePresence>
          {!caught && (
            <motion.div
              className="scroll-hint"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              animate={{ y: [0, 8, 0], transition: { duration: 1.4, repeat: Infinity } }}
            >
              <span>Scroll to see Rex fetch</span>
              <svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 3v14M5 12l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chase track */}
        <div className="chase-track">
          {/* Ground shadow */}
          <motion.div
            className="dog-shadow"
            style={{ x: dogX }}
            animate={caught ? { scaleX: 1.4, opacity: 0.6 } : { scaleX: 1, opacity: 0.35 }}
          />

          {/* Frisbee */}
          <motion.div className="frisbee-wrap" style={{ x: frisbeeX, y: frisbeeY }}>
            <Frisbee spinning={!caught} caught={caught} />
            <AnimatePresence>
              {caught && (
                <motion.div
                  className="catch-burst"
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  exit={{}}
                  transition={{ duration: 0.6 }}
                />
              )}
            </AnimatePresence>
          </motion.div>

          {/* Rottweiler */}
          <motion.div className="dog-wrap" style={{ x: dogX }}>
            <Rottweiler running={!caught} caught={caught} />
            <AnimatePresence>
              {caught && (
                <motion.div
                  className="catch-label"
                  initial={{ opacity: 0, y: -10, scale: 0.7 }}
                  animate={{ opacity: 1, y: -56, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                >
                  Got it! 🎉
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Ground line */}
        <div className="ground-line" />
      </div>
    </div>
  )
}
