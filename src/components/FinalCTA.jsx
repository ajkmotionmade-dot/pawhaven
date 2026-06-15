import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function FinalCTA() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  function handleSubmit(e) {
    e.preventDefault()
    if (email) setDone(true)
  }

  return (
    <section id="cta" className="section cta-section" ref={ref}>
      <div className="cta-glow" />
      <motion.div
        className="cta-inner"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="cta-badge">🎉 Limited Time Offer</div>
        <h2 className="cta-h2">Get 20% off your<br />first order</h2>
        <p className="cta-sub">Join 50,000+ pet parents. No spam — just tail wags and savings.</p>
        {done ? (
          <motion.div
            className="cta-success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <span>🐾</span>
            <p>You're in! Check your inbox for your 20% off code.</p>
          </motion.div>
        ) : (
          <form className="cta-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="cta-input"
            />
            <button type="submit" className="btn-primary cta-btn">Get My 20% Off →</button>
          </form>
        )}
        <p className="cta-fine">Unsubscribe anytime. Your privacy matters.</p>

        <div className="cta-perks">
          <span>✓ Free shipping over $49</span>
          <span>✓ Cancel anytime</span>
          <span>✓ Happiness guarantee</span>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">🐾 PawHaven</div>
        <p className="footer-copy">© 2026 PawHaven Pty Ltd · Australia's Happiest Pet Store</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </section>
  )
}
