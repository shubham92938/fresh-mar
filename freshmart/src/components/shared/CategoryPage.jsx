import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'
import FilterBar from './FilterBar'
import '../../styles/categorypage.css'

// Ek baar mein kitne products dikhenge
const PRODUCTS_PER_PAGE = 20

function CategoryPage({ banner, products }) {

  const [filteredProducts, setFilteredProducts] = useState(products)

  // Abhi kitne products dikh rahe hain
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE)

  // Jab filter change ho toh visible count reset karo
  const handleFilteredProducts = (result) => {
    setFilteredProducts(result)
    setVisibleCount(PRODUCTS_PER_PAGE)
  }

  // Jab page change ho toh reset karo
  useEffect(() => {
    setFilteredProducts(products)
    setVisibleCount(PRODUCTS_PER_PAGE)
  }, [products])

  // Jo products abhi screen pe dikhenge
  const visibleProducts = filteredProducts.slice(0, visibleCount)

  // Aur kitne baaki hain
  const remainingCount = filteredProducts.length - visibleCount

  // Load More button dabane pe 8 aur products aayenge
  const handleLoadMore = () => {
    setVisibleCount(prev => prev + PRODUCTS_PER_PAGE)
  }

  return (
    <div className="catpage">

      {/* Banner */}
      <motion.div
        className="catpage__banner"
        style={{ background: banner.gradient }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="catpage__orb"
          style={{ background: banner.accentColor }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <div className="catpage__banner-content">
          <motion.span
            className="catpage__banner-emoji"
            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {banner.emoji}
          </motion.span>
          <div>
            <motion.h1
              className="catpage__banner-title"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {banner.title}
            </motion.h1>
            <motion.p
              className="catpage__banner-subtitle"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              {banner.subtitle}
            </motion.p>
          </div>
        </div>

        <motion.div
          className="catpage__badge"
          style={{ background: banner.accentColor }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          {products.length} Products
        </motion.div>

      </motion.div>

      {/* Filter Bar */}
      <FilterBar
        products={products}
        onFilteredProducts={handleFilteredProducts}
      />

      {/* No Results */}
      {filteredProducts.length === 0 ? (
        <motion.div
          className="catpage__empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="catpage__empty-emoji">😕</span>
          <p className="catpage__empty-text">
            Koi product nahi mila — filters reset karo
          </p>
        </motion.div>
      ) : (
        <>
          {/* Products Grid */}
          <div className="catpage__grid">
            <AnimatePresence>
              {visibleProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  layout
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Progress Bar + Load More */}
          <div className="catpage__loadmore-wrap">

            {/* Kitne products dikh rahe hain — progress bar */}
            <div className="catpage__progress-info">
              <span className="catpage__progress-text">
                Showing <strong>{visibleProducts.length}</strong> of <strong>{filteredProducts.length}</strong> products
              </span>
              <div className="catpage__progress-bar">
                <motion.div
                  className="catpage__progress-fill"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(visibleProducts.length / filteredProducts.length) * 100}%`
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Load More Button — sirf tab dikhega jab aur products baaki hon */}
            <AnimatePresence>
              {remainingCount > 0 && (
                <motion.button
                  className="catpage__loadmore-btn"
                  onClick={handleLoadMore}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  whileHover={{ scale: 1.03, boxShadow: 'var(--shadow-green)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Load More
                  <span className="catpage__loadmore-count">
                    +{Math.min(remainingCount, PRODUCTS_PER_PAGE)} more
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Sab products dikh gaye */}
            {remainingCount === 0 && filteredProducts.length > PRODUCTS_PER_PAGE && (
              <motion.p
                className="catpage__all-loaded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                ✅ Sab products dikh gaye!
              </motion.p>
            )}

          </div>
        </>
      )}

    </div>
  )
}

export default CategoryPage