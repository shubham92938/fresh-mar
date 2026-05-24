import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SlidersHorizontal, ChevronDown, ChevronUp,
  Star, Tag, ArrowUpDown, X, Check
} from 'lucide-react'
import '../../styles/filterbar.css'

const sortOptions = [
  { id: 'default', label: 'Default' },
  { id: 'price_low', label: 'Price — Low to High' },
  { id: 'price_high', label: 'Price — High to Low' },
  { id: 'rating', label: 'Rating — High to Low' },
  { id: 'popular', label: 'Most Popular' },
  { id: 'discount', label: 'Discount — High to Low' },
]

const ratingOptions = [
  { id: 3, label: '3★ & above' },
  { id: 4, label: '4★ & above' },
  { id: 4.5, label: '4.5★ & above' },
]

const discountOptions = [
  { id: 10, label: '10% & above' },
  { id: 20, label: '20% & above' },
  { id: 30, label: '30% & above' },
]

function FilterBar({ products, onFilteredProducts }) {
  const [showFilters, setShowFilters] = useState(false)
  const [activeFiltersCount, setActiveFiltersCount] = useState(0)

  // --- Applied State — jo abhi screen pe lag raha hai ---
  const [appliedSort, setAppliedSort] = useState('default')
  const [appliedRating, setAppliedRating] = useState(0)
  const [appliedDiscount, setAppliedDiscount] = useState(0)
  const [appliedPrice, setAppliedPrice] = useState([0, 1000])

  // --- Pending State — jo user ne select kiya hai but apply nahi kiya ---
  const [pendingSort, setPendingSort] = useState('default')
  const [pendingRating, setPendingRating] = useState(0)
  const [pendingDiscount, setPendingDiscount] = useState(0)
  const [pendingPrice, setPendingPrice] = useState([0, 1000])

  // Apply button dabane pe hi filter lagega
  const handleApply = () => {
    let result = [...products]

    // Price filter
    result = result.filter(p =>
      p.price >= pendingPrice[0] && p.price <= pendingPrice[1]
    )

    // Rating filter
    if (pendingRating > 0) {
      result = result.filter(p => p.rating >= pendingRating)
    }

    // Discount filter
    if (pendingDiscount > 0) {
      result = result.filter(p => {
        const disc = Math.round(
          ((p.originalPrice - p.price) / p.originalPrice) * 100
        )
        return disc >= pendingDiscount
      })
    }

    // Sort
    switch (pendingSort) {
      case 'price_low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews)
        break
      case 'discount':
        result.sort((a, b) => {
          const dA = Math.round(((a.originalPrice - a.price) / a.originalPrice) * 100)
          const dB = Math.round(((b.originalPrice - b.price) / b.originalPrice) * 100)
          return dB - dA
        })
        break
      default:
        break
    }

    // Applied state update karo
    setAppliedSort(pendingSort)
    setAppliedRating(pendingRating)
    setAppliedDiscount(pendingDiscount)
    setAppliedPrice(pendingPrice)

    // Active filters count
    let count = 0
    if (pendingSort !== 'default') count++
    if (pendingRating > 0) count++
    if (pendingDiscount > 0) count++
    if (pendingPrice[0] > 0 || pendingPrice[1] < 1000) count++
    setActiveFiltersCount(count)

    // Parent ko filtered products bhejo
    onFilteredProducts(result)

    // Panel band karo
    setShowFilters(false)
  }

  // Reset — sab kuch default pe
  const handleReset = () => {
    setPendingSort('default')
    setPendingRating(0)
    setPendingDiscount(0)
    setPendingPrice([0, 1000])
    setAppliedSort('default')
    setAppliedRating(0)
    setAppliedDiscount(0)
    setAppliedPrice([0, 1000])
    setActiveFiltersCount(0)
    onFilteredProducts(products)
  }

  // Cancel — pending changes discard karo, applied wale raho
  const handleCancel = () => {
    setPendingSort(appliedSort)
    setPendingRating(appliedRating)
    setPendingDiscount(appliedDiscount)
    setPendingPrice(appliedPrice)
    setShowFilters(false)
  }

  return (
    <div className="filterbar">

      {/* Top Row */}
      <div className="filterbar__top">

        <p className="filterbar__count">
          Showing <strong>{products.length}</strong> products
        </p>

        <div className="filterbar__actions">

          {/* Sort Dropdown — sort sirf yahan se hoga */}
          <div className="filterbar__sort-wrap">
            <motion.button
              className="filterbar__btn"
              whileTap={{ scale: 0.97 }}
            >
              <ArrowUpDown size={16} />
              Sort: {sortOptions.find(s => s.id === appliedSort)?.label}
              <ChevronDown size={14} />
            </motion.button>

            <div className="filterbar__sort-dropdown">
              {sortOptions.map(opt => (
                <motion.div
                  key={opt.id}
                  className={`filterbar__sort-option ${appliedSort === opt.id ? 'filterbar__sort-option--active' : ''}`}
                  onClick={() => {
                    // Sort seedha apply hoga — no pending
                    setAppliedSort(opt.id)
                    setPendingSort(opt.id)
                    let result = [...products]
                    switch (opt.id) {
                      case 'price_low': result.sort((a, b) => a.price - b.price); break
                      case 'price_high': result.sort((a, b) => b.price - a.price); break
                      case 'rating': result.sort((a, b) => b.rating - a.rating); break
                      case 'popular': result.sort((a, b) => b.reviews - a.reviews); break
                      case 'discount':
                        result.sort((a, b) => {
                          const dA = Math.round(((a.originalPrice - a.price) / a.originalPrice) * 100)
                          const dB = Math.round(((b.originalPrice - b.price) / b.originalPrice) * 100)
                          return dB - dA
                        })
                        break
                      default: break
                    }
                    onFilteredProducts(result)
                    // Count update
                    let count = activeFiltersCount
                    if (opt.id !== 'default' && appliedSort === 'default') count++
                    if (opt.id === 'default' && appliedSort !== 'default') count--
                    setActiveFiltersCount(count)
                  }}
                  whileHover={{ backgroundColor: 'var(--green-pale)' }}
                >
                  {opt.label}
                  {appliedSort === opt.id && (
                    <motion.div className="filterbar__sort-dot" layoutId="sortDot" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Filter Toggle Button */}
          <motion.button
            className={`filterbar__btn ${showFilters ? 'filterbar__btn--active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
            whileTap={{ scale: 0.97 }}
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeFiltersCount > 0 && (
              <span className="filterbar__badge">{activeFiltersCount}</span>
            )}
            {showFilters
              ? <ChevronUp size={14} />
              : <ChevronDown size={14} />
            }
          </motion.button>

          {/* Reset Button */}
          <AnimatePresence>
            {activeFiltersCount > 0 && (
              <motion.button
                className="filterbar__reset"
                onClick={handleReset}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileTap={{ scale: 0.95 }}
              >
                <X size={14} />
                Reset
              </motion.button>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            className="filterbar__panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="filterbar__panel-inner">

              {/* Price Range */}
              <div className="filterbar__group">
                <p className="filterbar__group-title">
                  <Tag size={15} /> Price Range
                </p>
                <div className="filterbar__price">
                  <div className="filterbar__price-inputs">
                    <div className="filterbar__price-field">
                      <label>Min</label>
                      <input
                        type="number"
                        className="filterbar__price-input"
                        value={pendingPrice[0]}
                        onChange={e => setPendingPrice([Number(e.target.value), pendingPrice[1]])}
                        min={0}
                        max={pendingPrice[1]}
                      />
                    </div>
                    <span className="filterbar__price-dash">—</span>
                    <div className="filterbar__price-field">
                      <label>Max</label>
                      <input
                        type="number"
                        className="filterbar__price-input"
                        value={pendingPrice[1]}
                        onChange={e => setPendingPrice([pendingPrice[0], Number(e.target.value)])}
                        min={pendingPrice[0]}
                        max={1000}
                      />
                    </div>
                  </div>
                  <div className="filterbar__price-range">
                    <span>₹{pendingPrice[0]}</span>
                    <input
                      type="range"
                      min={0}
                      max={1000}
                      value={pendingPrice[1]}
                      onChange={e => setPendingPrice([pendingPrice[0], Number(e.target.value)])}
                      className="filterbar__slider"
                    />
                    <span>₹{pendingPrice[1]}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="filterbar__group">
                <p className="filterbar__group-title">
                  <Star size={15} /> Minimum Rating
                </p>
                <div className="filterbar__chips">
                  {ratingOptions.map(opt => (
                    <motion.button
                      key={opt.id}
                      className={`filterbar__chip ${pendingRating === opt.id ? 'filterbar__chip--active' : ''}`}
                      onClick={() => setPendingRating(pendingRating === opt.id ? 0 : opt.id)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Discount */}
              <div className="filterbar__group">
                <p className="filterbar__group-title">
                  <Tag size={15} /> Minimum Discount
                </p>
                <div className="filterbar__chips">
                  {discountOptions.map(opt => (
                    <motion.button
                      key={opt.id}
                      className={`filterbar__chip ${pendingDiscount === opt.id ? 'filterbar__chip--active' : ''}`}
                      onClick={() => setPendingDiscount(pendingDiscount === opt.id ? 0 : opt.id)}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </div>

            </div>

            {/* Apply + Cancel Buttons */}
            <div className="filterbar__footer">
              <motion.button
                className="filterbar__cancel-btn"
                onClick={handleCancel}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <X size={15} />
                Cancel
              </motion.button>
              <motion.button
                className="filterbar__apply-btn"
                onClick={handleApply}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <Check size={15} />
                Apply Filters
              </motion.button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default FilterBar