import { motion, useScroll, useTransform } from 'framer-motion'

export default function NavBar() {
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 80], ['rgba(255,248,240,0)', 'rgba(255,248,240,0.95)'])
  const shadow = useTransform(scrollY, [0, 80], ['0 0 0 rgba(0,0,0,0)', '0 2px 20px rgba(200,100,40,0.12)'])
  const blur = useTransform(scrollY, [0, 80], [0, 14])

  return (
    <motion.nav
      style={{ background: bg, boxShadow: shadow, backdropFilter: `blur(${blur.get()}px)` }}
      className="navbar"
    >
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="logo-icon">🐾</span>
          <span className="logo-text">PawHaven</span>
        </div>
        <div className="nav-links">
          <a href="#features">Why Us</a>
          <a href="#products">Shop</a>
          <a href="#reviews">Reviews</a>
        </div>
        <a href="#cta" className="nav-cta">Get 20% Off</a>
      </div>
    </motion.nav>
  )
}
