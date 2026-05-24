import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import ProductCard from '../components/shared/ProductCard'
import { frequentlyBoughtData } from '../data/frequentlyBoughtData'
import '../styles/frequentlybought.css'

function FrequentlyBought() {
  return (
    <div className="frequent">

      {/* Banner */}
      <motion.div
        className="frequent__banner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="frequent__banner-content">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <RefreshCw size={48} color="white" />
          </motion.div>
          <div>
            <h1 className="frequent__banner-title">Frequently Bought</h1>
            <p className="frequent__banner-subtitle">Your regular essentials — reorder in one tap</p>
          </div>
        </div>
        <div className="frequent__banner-badge">
          {frequentlyBoughtData.length} Items
        </div>
      </motion.div>

      {/* Grid */}
      <div className="catpage__grid">
        {frequentlyBoughtData.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default FrequentlyBought