import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const FEATURES = [
  { icon: '🚚', title: 'Same-Day Delivery', body: 'Order by 2pm and your pet\'s essentials arrive before bedtime. Tracked every step.' },
  { icon: '🩺', title: 'Vet-Approved Range', body: 'Every product is reviewed and endorsed by certified veterinary nutritionists.' },
  { icon: '💛', title: 'Happiness Guarantee', body: 'Not happy? We\'ll replace or refund — no questions, no hassle, no exceptions.' },
]

function Card({ icon, title, body, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className="feature-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12 }}
    >
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{body}</p>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="section features-section">
      <div className="section-inner">
        <div className="section-label">Why PawHaven</div>
        <h2 className="section-h2">Your pet deserves the best.<br />We make that easy.</h2>
        <div className="features-grid">
          {FEATURES.map((f, i) => <Card key={f.title} {...f} index={i} />)}
        </div>
      </div>
    </section>
  )
}
