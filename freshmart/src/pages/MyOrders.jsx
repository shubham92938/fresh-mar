import { motion } from 'framer-motion'
import { PackageCheck, Truck, Clock, ChevronRight } from 'lucide-react'
import { myOrdersData } from '../data/myOrdersData'
import '../styles/myorders.css'
import { useSearch } from '../context/searchFilter'

const statusConfig = {
  Delivered: { color: '#2d6a2d', bg: '#e8f5e9', icon: PackageCheck },
  'Out for Delivery': { color: '#f57c00', bg: '#fff3e0', icon: Truck },
  Processing: { color: '#1a73e8', bg: '#e3f2fd', icon: Clock },
}

function MyOrders() {
     const {searchTerm} = useSearch()
          const filteredProducts = myOrdersData.filter((item)=>{ 
            const priceMatch = item.total.toString().includes(searchTerm.toLowerCase()) 
            const nameMatch = item.items?.map((i) => i.name).join(' ').toLowerCase().includes(searchTerm.toLowerCase())
            return nameMatch || priceMatch 
          })
  return (
    <div className="orders">

      {/* Header Banner */}
      <motion.div
        className="orders__banner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="orders__banner-content">
          <motion.span
            className="orders__banner-emoji"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            📦
          </motion.span>
          <div>
            <h1 className="orders__banner-title">My Orders</h1>
            <p className="orders__banner-subtitle">Track and manage all your orders</p>
          </div>
        </div>
        <div className="orders__banner-badge">{filteredProducts.length} Orders</div>
      </motion.div>

      {/* Orders List */}
      <div className="orders__list">
        {filteredProducts.map((order, i) => {
          const status = statusConfig[order.status]
          const StatusIcon = status.icon
          return (
            <motion.div
              key={order.id}
              className="orders__card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
            >
              {/* Card Header */}
              <div className="orders__card-header">
                <div className="orders__card-id">
                  <span className="orders__id-label">Order ID</span>
                  <span className="orders__id-value">#{order.id}</span>
                </div>
                <div
                  className="orders__status"
                  style={{ background: status.bg, color: status.color }}
                >
                  <StatusIcon size={14} />
                  {order.status}
                </div>
              </div>

              {/* Items */}
              <div className="orders__items">
                {order?.items?.map((item, j) => (
                  <div key={j} className="orders__item">
                    <span className="orders__item-emoji">{item.emoji}</span>
                    <div className="orders__item-info">
                      <span className="orders__item-name">{item.name}</span>
                      <span className="orders__item-qty">{item.quantity}</span>
                    </div>
                    <span className="orders__item-price">₹{item.price}</span>
                  </div>
                ))}
              </div>

              {/* Card Footer */}
              <div className="orders__card-footer">
                <div className="orders__meta">
                  <span className="orders__date">📅 {order.date}</span>
                  <span className="orders__total">Total: <strong>₹{order.total}</strong></span>
                </div>
                <motion.button
                  className="orders__details-btn"
                  whileHover={{ x: 4 }}
                >
                  View Details <ChevronRight size={15} />
                </motion.button>
              </div>

            </motion.div>
          )
        })}
      </div>

    </div>
  )
}

export default MyOrders