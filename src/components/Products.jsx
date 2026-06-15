import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const PRODUCTS = [
  { emoji: '🦴', name: 'Grain-Free Beef', type: 'Dog Food', price: '$34', was: null, deal: 'Buy 2 Get 1 Free', badge: 'Best Seller', rating: 4.9, reviews: 2841 },
  { emoji: '🐟', name: 'Ocean Salmon Pâté', type: 'Cat Food', price: '$19', was: '$28', deal: '3 for 2', badge: 'Sale', rating: 4.8, reviews: 1203 },
  { emoji: '🎾', name: 'Bounce & Chase Set', type: 'Dog Toy', price: '$17', was: '$22', deal: '22% off', badge: 'On Sale', rating: 4.7, reviews: 956 },
  { emoji: '🏡', name: 'Cosy Burrow Bed', type: 'Dog Bed', price: '$89', was: null, deal: null, badge: 'Top Rated', rating: 5.0, reviews: 612 },
  { emoji: '🐾', name: 'Hip & Joint Chews', type: 'Supplement', price: '$35', was: '$41', deal: '15% off', badge: 'Vet Pick', rating: 4.9, reviews: 3120 },
  { emoji: '🪶', name: 'Feather Wand Deluxe', type: 'Cat Toy', price: '$18', was: null, deal: null, badge: null, rating: 4.6, reviews: 889 },
]

function Stars({ n, reviews }) {
  const fmt = reviews >= 1000 ? (reviews / 1000).toFixed(1) + 'k' : reviews
  return (
    <span className="stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < Math.floor(n) ? '#F5C842' : '#444' }}>★</span>
      ))}
      <span className="star-count">{n} ({fmt})</span>
    </span>
  )
}

function ProductCard({ emoji, name, type, price, was, deal, badge, rating, reviews, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const onSale = !!was
  return (
    <motion.div
      ref={ref}
      className={`product-card${onSale ? ' product-card--sale' : ''}`}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      {badge && (
        <div className={`product-badge${onSale ? ' product-badge--sale' : ''}`}>{badge}</div>
      )}
      <div className="product-emoji">{emoji}</div>
      <div className="product-type">{type}</div>
      <div className="product-name">{name}</div>
      {deal && <div className="product-deal-tag">{deal}</div>}
      <Stars n={rating} reviews={reviews} />
      <div className="product-footer">
        <div className="product-price-block">
          <span className={`product-price${onSale ? ' product-price--sale' : ''}`}>{price}</span>
          {was && <span className="product-was">{was}</span>}
        </div>
        <button className="btn-add">Add to cart</button>
      </div>
    </motion.div>
  )
}

export default function Products() {
  return (
    <section id="products" className="section products-section">
      <div className="section-inner">
        <div className="section-label">Top Picks</div>
        <h2 className="section-h2">Loved by 50,000+ pets<br />across Australia</h2>
        <div className="products-grid">
          {PRODUCTS.map((p, i) => <ProductCard key={p.name} {...p} index={i} />)}
        </div>
        <div className="products-footer">
          <a href="#" className="btn-ghost-lg">View all 800+ products →</a>
        </div>
      </div>
    </section>
  )
}
