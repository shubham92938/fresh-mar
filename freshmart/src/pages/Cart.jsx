import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart, Plus, Minus, Trash2, Tag,
  ChevronRight, MapPin, Clock, Shield,
  Truck, Gift, ArrowLeft, CheckCircle
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { deliverySlots, promoCodesData } from '../data/cartData'
import '../styles/cart.css'

function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)
  const [promoError, setPromoError] = useState('')
  const [selectedSlot, setSelectedSlot] = useState(deliverySlots[0].id)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const deliveryFee = cartTotal >= 499 ? 0 : 49
  const discount = appliedPromo
    ? appliedPromo.type === 'percent'
      ? Math.round((cartTotal * appliedPromo.discount) / 100)
      : appliedPromo.discount
    : 0
  const finalTotal = cartTotal + deliveryFee - discount

  const handleApplyPromo = () => {
    const found = promoCodesData.find(
      p => p.code === promoCode.toUpperCase()
    )
    if (found) {
      setAppliedPromo(found)
      setPromoError('')
    } else {
      setPromoError('Invalid promo code. Try WELCOME10 or FRESH20')
      setAppliedPromo(null)
    }
  }

  const handleRemovePromo = () => {
    setAppliedPromo(null)
    setPromoCode('')
    setPromoError('')
  }

  const handlePlaceOrder = () => {
    setOrderPlaced(true)
  }

  // Order Placed Screen
  if (orderPlaced) {
    return (
      <motion.div
        className="cart__success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <CheckCircle size={80} color="#2d6a2d" />
        </motion.div>
        <h1 className="cart__success-title">Order Placed!</h1>
        <p className="cart__success-subtitle">
          Your order has been placed successfully. 🎉
        </p>
        <p className="cart__success-delivery">
          🚴 Estimated delivery in <strong>30 minutes</strong>
        </p>
        <motion.button
          className="cart__success-btn"
          onClick={() => {
            setOrderPlaced(false)
            cartItems.forEach(item => removeFromCart(item.id))
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Continue Shopping
        </motion.button>
      </motion.div>
    )
  }

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <motion.div
        className="cart__empty"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ShoppingCart size={80} color="var(--border-color)" />
        </motion.div>
        <h2 className="cart__empty-title">Your cart is empty</h2>
        <p className="cart__empty-subtitle">
          Add items from the store to get started
        </p>
        <motion.a
          href="/"
          className="cart__empty-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <ArrowLeft size={18} />
          Start Shopping
        </motion.a>
      </motion.div>
    )
  }

  return (
    <div className="cart">

      {/* Header */}
      <motion.div
        className="cart__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="cart__header-content">
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ display: 'inline-block', fontSize: '2.5rem' }}
          >
            🛒
          </motion.span>
          <div>
            <h1 className="cart__header-title">My Cart</h1>
            <p className="cart__header-subtitle">
              {cartItems.length} item{cartItems.length > 1 ? 's' : ''} in your cart
            </p>
          </div>
        </div>
        {cartTotal < 499 && (
          <motion.div
            className="cart__free-delivery-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Truck size={16} />
            Add ₹{499 - cartTotal} more for <strong>FREE delivery</strong>
          </motion.div>
        )}
      </motion.div>

      {/* Main Content */}
      <div className="cart__body">

        {/* Left — Items */}
        <div className="cart__left">

          {/* Items List */}
          <div className="cart__section">
            <h2 className="cart__section-title">Order Items</h2>
            <div className="cart__items">
              <AnimatePresence>
                {cartItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    className="cart__item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ delay: i * 0.06 }}
                    layout
                  >
                    {/* Emoji */}
                    <div className="cart__item-image">
                      <span className="cart__item-emoji">{item.emoji}</span>
                    </div>

                    {/* Info */}
                    <div className="cart__item-info">
                      <p className="cart__item-name">{item.name}</p>
                      <p className="cart__item-qty">{item.quantity}</p>
                      <p className="cart__item-price">₹{item.price}</p>
                    </div>

                    {/* Counter */}
                    <div className="cart__item-controls">
                      <div className="cart__counter">
                        <motion.button
                          className="cart__counter-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          whileTap={{ scale: 0.85 }}
                        >
                          <Minus size={14} />
                        </motion.button>
                        <span className="cart__counter-num">{item.quantity}</span>
                        <motion.button
                          className="cart__counter-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          whileTap={{ scale: 0.85 }}
                        >
                          <Plus size={14} />
                        </motion.button>
                      </div>

                      {/* Subtotal */}
                      <p className="cart__item-subtotal">
                        ₹{item.price * item.quantity}
                      </p>

                      {/* Remove */}
                      <motion.button
                        className="cart__remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Delivery Slot */}
          <div className="cart__section">
            <h2 className="cart__section-title">
              <Clock size={18} /> Choose Delivery Slot
            </h2>
            <div className="cart__slots">
              {deliverySlots.map(slot => (
                <motion.div
                  key={slot.id}
                  className={`cart__slot ${selectedSlot === slot.id ? 'cart__slot--active' : ''}`}
                  onClick={() => setSelectedSlot(slot.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="cart__slot-radio">
                    {selectedSlot === slot.id && (
                      <motion.div
                        className="cart__slot-radio-dot"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}
                  </div>
                  <span className="cart__slot-time">{slot.time}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="cart__section">
            <h2 className="cart__section-title">
              <MapPin size={18} /> Delivery Address
            </h2>
            <div className="cart__address">
              <div className="cart__address-icon">
                <MapPin size={20} color="var(--green-primary)" />
              </div>
              <div className="cart__address-info">
                <p className="cart__address-name">Home</p>
                <p className="cart__address-detail">
                  123, Green Park Society, Satellite Road, Ahmedabad, Gujarat — 380054
                </p>
              </div>
              <button className="cart__address-change">Change</button>
            </div>
          </div>

        </div>

        {/* Right — Summary */}
        <div className="cart__right">

          {/* Promo Code */}
          <div className="cart__section">
            <h2 className="cart__section-title">
              <Tag size={18} /> Promo Code
            </h2>
            {appliedPromo ? (
              <motion.div
                className="cart__promo-applied"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={18} color="var(--green-primary)" />
                <span>
                  <strong>{appliedPromo.code}</strong> applied!
                  {appliedPromo.type === 'percent'
                    ? ` ${appliedPromo.discount}% off`
                    : ` ₹${appliedPromo.discount} off`}
                </span>
                <button
                  className="cart__promo-remove"
                  onClick={handleRemovePromo}
                >
                  Remove
                </button>
              </motion.div>
            ) : (
              <div className="cart__promo">
                <input
                  className="cart__promo-input"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleApplyPromo()}
                />
                <motion.button
                  className="cart__promo-btn"
                  onClick={handleApplyPromo}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Apply
                </motion.button>
              </div>
            )}
            {promoError && (
              <motion.p
                className="cart__promo-error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {promoError}
              </motion.p>
            )}
          </div>

          {/* Bill Summary */}
          <div className="cart__section">
            <h2 className="cart__section-title">Bill Summary</h2>
            <div className="cart__bill">

              <div className="cart__bill-row">
                <span>Item Total</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="cart__bill-row">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'cart__bill-free' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>

              {appliedPromo && (
                <motion.div
                  className="cart__bill-row cart__bill-discount"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <span>Promo Discount</span>
                  <span>— ₹{discount}</span>
                </motion.div>
              )}

              <div className="cart__bill-divider" />

              <div className="cart__bill-row cart__bill-total">
                <span>Total Amount</span>
                <span>₹{finalTotal}</span>
              </div>

              {discount > 0 && (
                <motion.div
                  className="cart__bill-savings"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  🎉 You are saving ₹{discount} on this order!
                </motion.div>
              )}

            </div>
          </div>

          {/* Trust Badges */}
          <div className="cart__trust">
            <div className="cart__trust-item">
              <Shield size={16} color="var(--green-primary)" />
              <span>100% Safe Payments</span>
            </div>
            <div className="cart__trust-item">
              <Truck size={16} color="var(--green-primary)" />
              <span>Fast Delivery</span>
            </div>
            <div className="cart__trust-item">
              <Gift size={16} color="var(--green-primary)" />
              <span>Best Prices</span>
            </div>
          </div>

          {/* Place Order Button */}
          <motion.button
            className="cart__place-order"
            onClick={handlePlaceOrder}
            whileHover={{ scale: 1.03, boxShadow: 'var(--shadow-green)' }}
            whileTap={{ scale: 0.97 }}
          >
            Place Order — ₹{finalTotal}
            <ChevronRight size={20} />
          </motion.button>

        </div>
      </div>
    </div>
  )
}

export default Cart