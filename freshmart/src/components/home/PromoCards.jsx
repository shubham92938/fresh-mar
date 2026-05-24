import { motion } from 'framer-motion'
import { ArrowRight, Percent, Truck, Package } from 'lucide-react'
import '../../styles/promo.css'

const promos = [
  {
    id: 1,
    icon: Percent,
    title: 'Deals of the Day',
    subtitle: 'Best offers on top products',
    cta: 'Shop now',
    bg: 'linear-gradient(135deg, #fff8e1, #ffe082)',
    iconBg: '#f9a825',
    textColor: '#5a3e00',
    ctaColor: '#f9a825',
    emoji: '🛒',
  },
  {
    id: 2,
    icon: Truck,
    title: 'Free Delivery',
    subtitle: 'On orders above ₹499',
    cta: 'Shop now',
    bg: 'linear-gradient(135deg, #e3f2fd, #90caf9)',
    iconBg: '#1a73e8',
    textColor: '#0d2f5e',
    ctaColor: '#1a73e8',
    emoji: '🛵',
  },
  {
    id: 3,
    icon: Package,
    title: 'Super Saver Combos',
    subtitle: 'Save more with exclusive combos',
    cta: 'Shop combos',
    bg: 'linear-gradient(135deg, #fce4ec, #f48fb1)',
    iconBg: '#e53935',
    textColor: '#5a0016',
    ctaColor: '#e53935',
    emoji: '🎁',
  },
]

function PromoCards() {
  return (
    <div className="promo">
      {promos.map((promo, i) => {
        const Icon = promo.icon
        return (
          <motion.div
            key={promo.id}
            className="promo__card"
            style={{ background: promo.bg }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ scale: 1.03, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
          >
            {/* Icon */}
            <div
              className="promo__icon"
              style={{ background: promo.iconBg }}
            >
              <Icon size={18} color="white" />
            </div>

            {/* Text */}
            <div className="promo__text">
              <p className="promo__title" style={{ color: promo.textColor }}>
                {promo.title}
              </p>
              <p className="promo__subtitle" style={{ color: promo.textColor }}>
                {promo.subtitle}
              </p>
              <button
                className="promo__cta"
                style={{ color: promo.ctaColor }}
              >
                {promo.cta}
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Emoji */}
            <div className="promo__emoji">{promo.emoji}</div>

          </motion.div>
        )
      })}
    </div>
  )
}

export default PromoCards