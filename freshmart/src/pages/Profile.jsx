import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Mail, Phone, MapPin, Package,
  PiggyBank, Edit2, Check, X, Plus,
  ChevronRight, Star, LogOut
} from 'lucide-react'
import { profileData, savedAddresses } from '../data/profileData'
import { useCart } from '../context/CartContext'
import '../styles/profile.css'

function Profile() {
  const [profile, setProfile] = useState(profileData)
  const [addresses, setAddresses] = useState(savedAddresses)
  const [editing, setEditing] = useState(false)
  const [editData, setEditData] = useState(profileData)
  const { cartTotal, cartItems } = useCart()

  const handleSave = () => {
    setProfile(editData)
    setEditing(false)
  }

  const handleCancel = () => {
    setEditData(profile)
    setEditing(false)
  }

  const handleSetDefault = (id) => {
    setAddresses(prev =>
      prev.map(a => ({ ...a, isDefault: a.id === id }))
    )
  }

  const handleDeleteAddress = (id) => {
    setAddresses(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div className="profile">

      {/* Top Banner */}
      <motion.div
        className="profile__banner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.div
          className="profile__orb"
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Avatar */}
        <motion.div
          className="profile__avatar"
          whileHover={{ scale: 1.05 }}
        >
          <span className="profile__avatar-emoji">{profile.emoji}</span>
        </motion.div>

        {/* Info */}
        <div className="profile__banner-info">
          <h1 className="profile__banner-name">{profile.name}</h1>
          <p className="profile__banner-email">{profile.email}</p>
          <p className="profile__banner-since">
            <Star size={13} fill="#ffd700" color="#ffd700" />
            Member since {profile.memberSince}
          </p>
        </div>

        {/* Edit Button */}
        <motion.button
          className="profile__edit-btn"
          onClick={() => setEditing(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Edit2 size={16} />
          Edit Profile
        </motion.button>

      </motion.div>

      {/* Stats Row */}
      <div className="profile__stats">
        {[
          { icon: Package, label: 'Total Orders', value: profile.totalOrders, color: '#1a73e8' },
          { icon: PiggyBank, label: 'Amount Saved', value: `₹${profile.savedAmount}`, color: '#2d6a2d' },
          { icon: Package, label: 'Cart Items', value: cartItems.length, color: '#f57c00' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            className="profile__stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
          >
            <div
              className="profile__stat-icon"
              style={{ background: stat.color + '20', color: stat.color }}
            >
              <stat.icon size={20} />
            </div>
            <p className="profile__stat-value">{stat.value}</p>
            <p className="profile__stat-label">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="profile__body">

        {/* Left — Personal Info */}
        <div className="profile__left">

          {/* Personal Info Card */}
          <div className="profile__card">
            <div className="profile__card-header">
              <h2 className="profile__card-title">
                <User size={18} /> Personal Information
              </h2>
            </div>

            <div className="profile__fields">
              <div className="profile__field">
                <label className="profile__field-label">
                  <User size={14} /> Full Name
                </label>
                {editing ? (
                  <input
                    className="profile__field-input"
                    value={editData.name}
                    onChange={e => setEditData({ ...editData, name: e.target.value })}
                  />
                ) : (
                  <p className="profile__field-value">{profile.name}</p>
                )}
              </div>

              <div className="profile__field">
                <label className="profile__field-label">
                  <Mail size={14} /> Email Address
                </label>
                {editing ? (
                  <input
                    className="profile__field-input"
                    value={editData.email}
                    onChange={e => setEditData({ ...editData, email: e.target.value })}
                  />
                ) : (
                  <p className="profile__field-value">{profile.email}</p>
                )}
              </div>

              <div className="profile__field">
                <label className="profile__field-label">
                  <Phone size={14} /> Phone Number
                </label>
                {editing ? (
                  <input
                    className="profile__field-input"
                    value={editData.phone}
                    onChange={e => setEditData({ ...editData, phone: e.target.value })}
                  />
                ) : (
                  <p className="profile__field-value">{profile.phone}</p>
                )}
              </div>
            </div>

            {/* Edit Actions */}
            <AnimatePresence>
              {editing && (
                <motion.div
                  className="profile__edit-actions"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <motion.button
                    className="profile__save-btn"
                    onClick={handleSave}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Check size={16} /> Save Changes
                  </motion.button>
                  <motion.button
                    className="profile__cancel-btn"
                    onClick={handleCancel}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <X size={16} /> Cancel
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Links */}
          <div className="profile__card">
            <div className="profile__card-header">
              <h2 className="profile__card-title">Quick Links</h2>
            </div>
            <div className="profile__links">
              {[
                { label: 'My Orders', path: '/my-orders', emoji: '📦' },
                { label: 'Wishlist', path: '/wishlist', emoji: '❤️' },
                { label: 'Frequently Bought', path: '/frequently-bought', emoji: '🔄' },
                { label: 'Offers', path: '/offers', emoji: '🏷️' },
              ].map((link, i) => (
                <motion.a
                  key={i}
                  href={link.path}
                  className="profile__link-item"
                  whileHover={{ x: 4 }}
                >
                  <span className="profile__link-emoji">{link.emoji}</span>
                  <span className="profile__link-label">{link.label}</span>
                  <ChevronRight size={16} className="profile__link-arrow" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Logout */}
          <motion.button
            className="profile__logout"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={18} />
            Logout
          </motion.button>

        </div>

        {/* Right — Saved Addresses */}
        <div className="profile__right">
          <div className="profile__card">
            <div className="profile__card-header">
              <h2 className="profile__card-title">
                <MapPin size={18} /> Saved Addresses
              </h2>
              <motion.button
                className="profile__add-address"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus size={15} /> Add New
              </motion.button>
            </div>

            <div className="profile__addresses">
              <AnimatePresence>
                {addresses.map((addr, i) => (
                  <motion.div
                    key={addr.id}
                    className={`profile__address-card ${addr.isDefault ? 'profile__address-card--default' : ''}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -2 }}
                  >
                    {/* Label Row */}
                    <div className="profile__address-top">
                      <div className="profile__address-label">
                        <span>{addr.emoji}</span>
                        <span className="profile__address-label-text">{addr.label}</span>
                        {addr.isDefault && (
                          <span className="profile__address-default-badge">Default</span>
                        )}
                      </div>
                      <div className="profile__address-actions">
                        {!addr.isDefault && (
                          <button
                            className="profile__address-set-default"
                            onClick={() => handleSetDefault(addr.id)}
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          className="profile__address-delete"
                          onClick={() => handleDeleteAddress(addr.id)}
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Address Text */}
                    <p className="profile__address-text">{addr.address}</p>
                    <p className="profile__address-city">
                      {addr.city} — {addr.pincode}
                    </p>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Profile