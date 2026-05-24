import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { shopByNeeds } from '../../data/mockData'
import "../../styles/shopbyneeds.css"

function ShopByNeeds() {
  const navigate = useNavigate()

  return (
    <div className="section">

      {/* Header */}
      <div className="section__header">
        <h2 className="section__title">Shop by Needs</h2>
      </div>

      {/* Grid */}
      <div className="needs__grid">
        {shopByNeeds.map((need, i) => (
          <motion.div
            key={need.id}
            className="needs__card"
            style={{ background: need.color }}
            onClick={() => navigate(need.path)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -5, boxShadow: '0 12px 32px rgba(0,0,0,0.10)' }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Emoji */}
            <motion.span
              className="needs__emoji"
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
            >
              {need.emoji}
            </motion.span>

            {/* Text */}
            <div className="needs__text">
              <p className="needs__label">{need.label}</p>
              <span className="needs__cta">
                View products <ArrowRight size={13} />
              </span>
            </div>

          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default ShopByNeeds