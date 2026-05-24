import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Star, Heart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import '../../styles/card.css'

function ProductCard({ product }) {
  const { addToCart, cartItems, updateQuantity } = useCart()
  const [wishlisted, setWishlisted] = useState(false)

  const cartItem = cartItems.find(item => item.id === product.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  )

  const handleAdd = () => addToCart(product)
  const handleIncrease = () => updateQuantity(product.id, quantity + 1)
  const handleDecrease = () => updateQuantity(product.id, quantity - 1)

  return (
    <motion.div
      className="pcard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0,0,0,0.10)' }}
      transition={{ duration: 0.25 }}
    >
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="pcard__discount">{discount}% OFF</div>
      )}

      {/* Wishlist */}
      <motion.button
        className={`pcard__wishlist ${wishlisted ? 'pcard__wishlist--active' : ''}`}
        onClick={() => setWishlisted(!wishlisted)}
        whileTap={{ scale: 0.8 }}
      >
        <Heart size={15} fill={wishlisted ? '#e53535' : 'none'} />
      </motion.button>

      {/* Emoji Image */}
      <div className="pcard__image">
        <span className="pcard__emoji">{product.emoji}</span>
      </div>

      {/* Info */}
      <div className="pcard__info">
        <p className="pcard__name">{product.name}</p>
        <p className="pcard__quantity">{product.quantity}</p>

        {/* Rating */}
        <div className="pcard__rating">
          <Star size={11} fill="#f9a825" color="#f9a825" />
          <span className="pcard__rating-score">{product.rating}</span>
          <span className="pcard__rating-count">({product.reviews})</span>
        </div>

        {/* Price Row */}
        <div className="pcard__price-row">
          <span className="pcard__price">₹{product.price}</span>
          <span className="pcard__original">₹{product.originalPrice}</span>
        </div>

        {/* Add / Counter */}
        <AnimatePresence mode="wait">
          {quantity === 0 ? (
            <motion.button
              key="add"
              className="pcard__add-btn"
              onClick={handleAdd}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Plus size={15} />
              Add
            </motion.button>
          ) : (
            <motion.div
              key="counter"
              className="pcard__counter"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <motion.button
                className="pcard__counter-btn"
                onClick={handleDecrease}
                whileTap={{ scale: 0.85 }}
              >
                <Minus size={14} />
              </motion.button>
              <span className="pcard__counter-num">{quantity}</span>
              <motion.button
                className="pcard__counter-btn"
                onClick={handleIncrease}
                whileTap={{ scale: 0.85 }}
              >
                <Plus size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  )
}

export default ProductCard