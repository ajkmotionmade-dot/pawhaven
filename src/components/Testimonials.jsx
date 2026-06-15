import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Sydney',
    avatar: '👩',
    pet: 'Border Collie owner',
    body: `"Rex has never been healthier. The vet actually asked what I switched to — PawHaven's grain-free range is the real deal. Delivery was at my door by 6pm same day."`,
    stars: 5,
  },
  {
    name: 'Tom K.',
    location: 'Melbourne',
    avatar: '👨',
    pet: 'Cat dad × 3',
    body: '"Three cats, three different dietary needs. PawHaven had everything and the chat support helped me choose the right food for each of them in under 5 minutes."',
    stars: 5,
  },
  {
    name: 'Priya R.',
    location: 'Brisbane',
    avatar: '🧑',
    pet: 'Rabbit & Guinea Pig mum',
    body: '"I was sceptical about same-day delivery but it genuinely happened. The hay was fresh and packaging was perfect. Subscription saves me 15% every month now."',
    stars: 5,
  },
]

function ReviewCard({ name, location, avatar, pet, body, stars, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className="review-card"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <div className="review-stars">{'★'.repeat(stars)}</div>
      <p className="review-body">{body}</p>
      <div className="review-author">
        <span className="review-avatar">{avatar}</span>
        <div>
          <div className="review-name">{name} · {location}</div>
          <div className="review-pet">{pet}</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section id="reviews" className="section testimonials-section">
      <div className="section-inner">
        <div className="section-label">Real Reviews</div>
        <h2 className="section-h2">50,000 happy pet parents<br />can't be wrong</h2>
        <div className="reviews-grid">
          {REVIEWS.map((r, i) => <ReviewCard key={r.name} {...r} index={i} />)}
        </div>
        <div className="trust-bar">
          <div className="trust-item"><span className="trust-num">4.9★</span><span>App Store</span></div>
          <div className="trust-divider" />
          <div className="trust-item"><span className="trust-num">50k+</span><span>Happy Customers</span></div>
          <div className="trust-divider" />
          <div className="trust-item"><span className="trust-num">98%</span><span>Same-Day Delivered</span></div>
          <div className="trust-divider" />
          <div className="trust-item"><span className="trust-num">100%</span><span>Vet Approved</span></div>
        </div>
      </div>
    </section>
  )
}
