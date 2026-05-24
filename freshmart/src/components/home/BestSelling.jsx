import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
// import ProductCard from '../../shared/ProductCard'
import ProductCard from '../shared/ProductCard'
import { bestSellingProducts } from '../../data/mockData'
import { useSearch} from '../../context/searchFilter'
function BestSelling() {
  const {searchTerm} = useSearch()
    const filteredProducts = bestSellingProducts.filter((item)=>{ 
      const priceMatch = item.price.toString().includes(searchTerm.toLowerCase()) 
      const nameMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
      return nameMatch || priceMatch 
    })
  return (
    <div className="section">

      {/* Header */}
      <div className="section__header">
        <h2 className="section__title">Best Selling Products</h2>
        <motion.button
          className="section__viewall"
          whileHover={{ x: 4 }}
        >
          View all <ArrowRight size={15} />
        </motion.button>
      </div>

      {/* Grid */}
      <div className="section__grid">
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

export default BestSelling