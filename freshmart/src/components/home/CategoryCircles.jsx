import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../../styles/category.css'

const categories = [
  { label: 'Fruits & Vegetables', emoji: '🥦', path: '/fruits-vegetables', color: '#e8f5e9' },
  { label: 'Dairy & Eggs', emoji: '🥛', path: '/dairy-eggs', color: '#e3f2fd' },
  { label: 'Bakery & Snacks', emoji: '🍪', path: '/bakery-snacks', color: '#fff3e0' },
  { label: 'Beverages', emoji: '🧃', path: '/beverages', color: '#e8eaf6' },
  { label: 'Grocery & Staples', emoji: '🛒', path: '/grocery-staples', color: '#fce4ec' },
  { label: 'Household Essentials', emoji: '🧹', path: '/household-essentials', color: '#e0f7fa' },
  { label: 'Personal Care', emoji: '🧴', path: '/personal-care', color: '#f3e5f5' },
  { label: 'Baby Care', emoji: '👶', path: '/baby-care', color: '#fff8e1' },
  { label: 'Pet Care', emoji: '🐾', path: '/pet-care', color: '#efebe9' },
]

function CategoryCircles() {
  const scrollRef = useRef(null)
  const navigate = useNavigate()

  const scroll = (dir) => {
    scrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' })
  }

  return (
    <div className="catcircle">

      {/* Left Arrow */}
      <motion.button
        className="catcircle__arrow catcircle__arrow--left"
        onClick={() => scroll(-1)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft size={18} />
      </motion.button>

      {/* Scroll Row */}
      <div className="catcircle__row" ref={scrollRef}>
        {categories.map((cat, i) => (
          <motion.div
            key={cat.label}
            className="catcircle__item"
            onClick={() => navigate(cat.path)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4 }}
          >
            {/* Circle */}
            <div
              className="catcircle__circle"
              style={{ background: cat.color }}
            >
              <span className="catcircle__emoji">{cat.emoji}</span>
            </div>

            {/* Label */}
            <p className="catcircle__label">{cat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Right Arrow */}
      <motion.button
        className="catcircle__arrow catcircle__arrow--right"
        onClick={() => scroll(1)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight size={18} />
      </motion.button>

    </div>
  )
}

export default CategoryCircles