import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import ProductCard from '../components/shared/ProductCard'
import { wishlistData } from '../data/wishlistData'
import '../styles/wishlist.css'
import { useSearch } from '../context/searchFilter'


function Wishlist() {
  const {searchTerm} = useSearch()
      const filteredProducts = wishlistData.filter((item)=>{ 
        const priceMatch = item.price.toString().includes(searchTerm.toLowerCase()) 
        const nameMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
        return nameMatch || priceMatch 
      })
  return (
    <div className="wishlist">

      {/* Banner */}
      <motion.div
        className="wishlist__banner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="wishlist__banner-content">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart size={48} fill="#e53935" color="#e53935" />
          </motion.div>
          <div>
            <h1 className="wishlist__banner-title">My Wishlist</h1>
            <p className="wishlist__banner-subtitle">Products you love — saved for later</p>
          </div>
        </div>
        <div className="wishlist__banner-badge">
          {wishlistData.length} Saved Items
        </div>
      </motion.div>

      {/* Grid */}
      <div className="catpage__grid">
        {filteredProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

    </div>
  )
}

export default Wishlist