import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// Countdown timer — 23h from page load
function useCountdown(hours = 23) {
  const end = useRef(Date.now() + hours * 3600 * 1000)
  const [left, setLeft] = useState(hours * 3600)
  useEffect(() => {
    const t = setInterval(() => {
      const secs = Math.max(0, Math.round((end.current - Date.now()) / 1000))
      setLeft(secs)
      if (secs === 0) clearInterval(t)
    }, 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(left / 3600)).padStart(2, '0')
  const m = String(Math.floor((left % 3600) / 60)).padStart(2, '0')
  const s = String(left % 60).padStart(2, '0')
  return { h, m, s }
}

const DEALS = [
  {
    tag: 'Most Popular',
    tagColor: '#FF5A1F',
    emoji: '🦴',
    title: 'Buy 2, Get 1 FREE',
    subtitle: 'On all dry dog food — mix & match brands',
    detail: 'Add 3 bags to cart, cheapest is free automatically.',
    saving: 'Save up to $41',
    cta: 'Shop Dog Food',
    bg: 'linear-gradient(135deg, #FFF3E0, #FFE0C8)',
    accent: '#FF5A1F',
  },
  {
    tag: 'Flash Deal',
    tagColor: '#8B5CF6',
    emoji: '🐟',
    title: '3 for 2',
    subtitle: 'All wet cat food pouches & tins',
    detail: 'Stock up and save — buy any 3, pay for 2.',
    saving: 'Save up to $28',
    cta: 'Shop Cat Food',
    bg: 'linear-gradient(135deg, #F0EEFF, #E0D4FF)',
    accent: '#8B5CF6',
    flash: true,
  },
  {
    tag: 'Bundle Deal',
    tagColor: '#06B6D4',
    emoji: '🎁',
    title: '20% OFF Bundles',
    subtitle: 'Food + toy + treat combos',
    detail: 'Pre-built bundles curated by vets for happy pets.',
    saving: 'Save up to $55',
    cta: 'View Bundles',
    bg: 'linear-gradient(135deg, #E0F9FF, #C8EFFF)',
    accent: '#06B6D4',
  },
  {
    tag: 'Loyalty Perk',
    tagColor: '#10B981',
    emoji: '🔄',
    title: 'Subscribe & Save 15%',
    subtitle: 'On every recurring order — cancel anytime',
    detail: 'Set your delivery schedule. Change or pause anytime.',
    saving: 'Save $8–$30/month',
    cta: 'Start Subscription',
    bg: 'linear-gradient(135deg, #E0FFF4, #C2F0E0)',
    accent: '#10B981',
  },
]

function DealCard({ tag, tagColor, emoji, title, subtitle, detail, saving, cta, bg, accent, flash, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      className="deal-card"
      style={{ background: bg }}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="deal-tag" style={{ background: tagColor }}>
        {flash && <span className="deal-flash-dot" />}
        {tag}
      </div>

      <div className="deal-emoji">{emoji}</div>
      <h3 className="deal-title" style={{ color: accent }}>{title}</h3>
      <p className="deal-subtitle">{subtitle}</p>

      <AnimatePresence>
        {hovered && (
          <motion.p
            className="deal-detail"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {detail}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="deal-footer">
        <span className="deal-saving" style={{ color: accent }}>✓ {saving}</span>
        <button className="deal-cta" style={{ background: accent }}>{cta} →</button>
      </div>
    </motion.div>
  )
}

export default function Deals() {
  const { h, m, s } = useCountdown(23)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="deals" className="section deals-section">
      <div className="section-inner">

        {/* Flash sale countdown banner */}
        <motion.div
          ref={ref}
          className="flash-banner"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flash-left">
            <span className="flash-fire">🔥</span>
            <div>
              <div className="flash-label">Flash Sale — Ends in</div>
              <div className="flash-clock">
                <span className="clock-block"><span className="clock-num">{h}</span><span className="clock-unit">hr</span></span>
                <span className="clock-sep">:</span>
                <span className="clock-block"><span className="clock-num">{m}</span><span className="clock-unit">min</span></span>
                <span className="clock-sep">:</span>
                <span className="clock-block"><span className="clock-num">{s}</span><span className="clock-unit">sec</span></span>
              </div>
            </div>
          </div>
          <div className="flash-right">
            <span className="flash-pill">Up to 40% off</span>
            <a href="#products" className="flash-shop">Shop now →</a>
          </div>
        </motion.div>

        <div className="section-label" style={{ marginTop: 48 }}>This Week's Deals</div>
        <h2 className="section-h2">More pet, less spend.</h2>

        <div className="deals-grid">
          {DEALS.map((d, i) => <DealCard key={d.title} {...d} index={i} />)}
        </div>

        {/* Bonus strip */}
        <div className="bonus-strip">
          <div className="bonus-item">
            <span className="bonus-icon">🚚</span>
            <div><strong>Free delivery</strong> on orders over $49</div>
          </div>
          <div className="bonus-divider" />
          <div className="bonus-item">
            <span className="bonus-icon">🎂</span>
            <div><strong>Birthday treat</strong> free gift on your pet's birthday</div>
          </div>
          <div className="bonus-divider" />
          <div className="bonus-item">
            <span className="bonus-icon">💳</span>
            <div><strong>Afterpay</strong> available on all orders</div>
          </div>
          <div className="bonus-divider" />
          <div className="bonus-item">
            <span className="bonus-icon">🔁</span>
            <div><strong>Easy returns</strong> 30-day no-questions return policy</div>
          </div>
        </div>

      </div>
    </section>
  )
}
