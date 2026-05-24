import { useState } from 'react'
import { Search, MapPin, User, ShoppingCart, ChevronDown, X, Menu } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useSearch } from '../../context/searchFilter'
import { Link, useNavigate } from 'react-router-dom'
import { allProductsData } from '../../data/allProductsData'
import { motion, AnimatePresence } from 'framer-motion'
import LocationModal from './LocationModal'
import '../../styles/header.css'
import useDarkMode from '../../hooks/useDarkMode'
import { Sun, Moon } from 'lucide-react'

function Header({ onMenuClick, sidebarOpen }) {
  const [inputValue, setInputValue] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [locationModal, setLocationModal] = useState(false)
  const [location, setLocation] = useState({ city: 'Ahmedabad', pincode: '380054' })
  const { setSearchTerm } = useSearch()
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const wrapperRef = useState(null)
 const { isDark, toggleDark } = useDarkMode()

  const handleChange = (e) => {
    const value = e.target.value
    setInputValue(value)
    setActiveIndex(-1)
    if (value.trim() === '') {
      setSuggestions([])
      setShowSuggestions(false)
      setSearchTerm('')
      navigate('/')
      return
    }
    const matched = allProductsData
      .filter(p => p.name.toLowerCase().includes(value.toLowerCase()))
      .slice(0, 6)
    setSuggestions(matched)
    setShowSuggestions(true)
  }

  const handleSearch = () => {
    if (inputValue.trim() === '') return
    setSearchTerm(inputValue)
    setShowSuggestions(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') setActiveIndex(prev => prev < suggestions.length - 1 ? prev + 1 : prev)
    if (e.key === 'ArrowUp') setActiveIndex(prev => prev > 0 ? prev - 1 : 0)
    if (e.key === 'Enter') {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        handleSuggestionClick(suggestions[activeIndex])
      } else {
        handleSearch()
      }
    }
    if (e.key === 'Escape') setShowSuggestions(false)
  }

  const handleSuggestionClick = (product) => {
    setInputValue(product.name)
    setSearchTerm(product.name)
    setShowSuggestions(false)
    navigate(product.page)
  }

  const handleClear = () => {
    setInputValue('')
    setSuggestions([])
    setShowSuggestions(false)
    setSearchTerm('')
    navigate('/')
  }

  return (
    <header className="header">

      {/* Hamburger — sirf mobile pe dikhega */}
      <motion.button
        className="header__hamburger"
        onClick={onMenuClick}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {sidebarOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Logo */}
      <div className="header__logo">
        <div className="header__logo-icon">
          <ShoppingCart size={22} color="white" />
        </div>
        <span className="header__logo-text">FreshMart</span>
      </div>

      {/* Search */}
      <div className="header__search-wrap">
        <div className="header__search">
          <Search size={18} className="header__search-icon" />
          <input
            type="text"
            placeholder="Search groceries..."
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            className="header__search-input"
          />
          {inputValue && (
            <button className="header__search-clear" onClick={handleClear}>
              <X size={16} />
            </button>
          )}
          <button className="header__search-btn" onClick={handleSearch}>
            <Search size={18} color="white" />
          </button>
        </div>

        {/* Suggestions */}
        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              className="header__suggestions"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {suggestions.map((product, i) => (
                <motion.div
                  key={product.id}
                  className={`header__suggestion-item ${activeIndex === i ? 'header__suggestion-item--active' : ''}`}
                  onClick={() => handleSuggestionClick(product)}
                  whileHover={{ backgroundColor: 'var(--green-pale)' }}
                >
                  <span className="header__suggestion-emoji">{product.emoji}</span>
                  <div className="header__suggestion-info">
                    <span className="header__suggestion-name">
                      {highlightMatch(product.name, inputValue)}
                    </span>
                    <span className="header__suggestion-category">{product.pageLabel}</span>
                  </div>
                  <span className="header__suggestion-price">₹{product.price}</span>
                </motion.div>
              ))}
              <div className="header__suggestion-viewall" onClick={handleSearch}>
                <Search size={14} />
                Search all results for "<strong>{inputValue}</strong>"
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right Section */}
      <div className="header__right">

        {/* Location */}
        <div className="header__location" onClick={() => setLocationModal(true)}>
          <MapPin size={18} className="header__location-icon" />
          <div className="header__location-text">
            <span className="header__location-label">Deliver to</span>
            <span className="header__location-city">
              {location.city}
              <ChevronDown size={14} />
            </span>
          </div>
        </div>

        {/* Account */}
        <Link to="/profile" style={{ textDecoration: 'none' }}>
          <div className="header__account">
            <User size={20} />
            <div className="header__account-text">
              <span className="header__account-label">Shubham</span>
              <span className="header__account-sub">Account <ChevronDown size={13} /></span>
            </div>
          </div>
        </Link>

        {/* Cart */}
        <Link to="/cart" style={{ textDecoration: 'none' }}>
          <div className="header__cart">
            <div className="header__cart-icon-wrap">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="header__cart-badge">{cartCount}</span>
              )}
            </div>
            <span className="header__cart-label">Cart</span>
          </div>
        </Link>

        {/* Dark Mode Toggle */}
<motion.button
  className="header__darkmode"
  onClick={toggleDark}
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.85 }}
  title={isDark ? 'Light Mode' : 'Dark Mode'}
>
  <AnimatePresence mode="wait">
    {isDark ? (
      <motion.div
        key="sun"
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Sun size={20} color="#f9a825" />
      </motion.div>
    ) : (
      <motion.div
        key="moon"
        initial={{ rotate: 90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: -90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Moon size={20} />
      </motion.div>
    )}
  </AnimatePresence>
</motion.button>

      </div>

      {/* Location Modal */}
      <LocationModal
        isOpen={locationModal}
        onClose={() => setLocationModal(false)}
        onSelect={(loc) => setLocation(loc)}
      />

    </header>
  )
}

function highlightMatch(text, query) {
  const index = text.toLowerCase().indexOf(query.toLowerCase())
  if (index === -1) return text
  return (
    <>
      {text.slice(0, index)}
      <span className="header__suggestion-highlight">
        {text.slice(index, index + query.length)}
      </span>
      {text.slice(index + query.length)}
    </>
  )
}

export default Header