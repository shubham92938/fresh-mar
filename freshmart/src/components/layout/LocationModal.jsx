import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, X, Check, Search, Navigation, Loader } from 'lucide-react'
import '../../styles/locationmodal.css'

const popularCities = [
  { city: 'Ahmedabad', pincode: '380054', emoji: '🏙️' },
  { city: 'Mumbai', pincode: '400001', emoji: '🌆' },
  { city: 'Delhi', pincode: '110001', emoji: '🏛️' },
  { city: 'Bangalore', pincode: '560001', emoji: '🌳' },
  { city: 'Pune', pincode: '411001', emoji: '🏘️' },
  { city: 'Surat', pincode: '395001', emoji: '💎' },
]

function LocationModal({ isOpen, onClose, onSelect }) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  // --- 3 states for current location feature ---

  // Loading — jab location fetch ho rahi ho
  const [locLoading, setLocLoading] = useState(false)

  // Error — jab user ne deny kiya ya kuch problem aaye
  const [locError, setLocError] = useState('')

  // Success — jab location mil jaaye
  const [locSuccess, setLocSuccess] = useState('')

  // --- Main Function — Current Location fetch karna ---
  const handleCurrentLocation = () => {

    // Step 1 — Check karo browser support karta hai ya nahi
    if (!navigator.geolocation) {
      setLocError('Aapka browser location support nahi karta')
      return
    }

    // Step 2 — Loading shuru karo, error/success clear karo
    setLocLoading(true)
    setLocError('')
    setLocSuccess('')

    // Step 3 — Browser se location maango
    navigator.geolocation.getCurrentPosition(

      // SUCCESS — lat lng mil gaya
      async (position) => {
        const lat = position.coords.latitude
        const lng = position.coords.longitude

        try {
          // Step 4 — Nominatim API ko lat/lng bhejo
          // Ye FREE API hai — lat lng se city/pincode deta hai
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
            {
              headers: {
                // Nominatim ko batana padta hai request kaun bhej raha hai
                'Accept-Language': 'en',
              }
            }
          )

          // Step 5 — Response ko JSON mein convert karo
          const data = await response.json()

          // Step 6 — Address ke parts nikalo
          // Nominatim ke response mein address object hota hai
          const city =
            data.address.city ||           // badi city
            data.address.town ||           // chhoti city
            data.address.village ||        // gaon
            data.address.county ||         // district
            'Unknown City'

          const pincode = data.address.postcode || '------'
          const state = data.address.state || ''

          // Step 7 — Location object banao
          const detectedLocation = {
            city,
            pincode,
            emoji: '📍',
            state,
            // Poora address bhi rakhte hain display ke liye
            fullAddress: data.display_name,
          }

          // Step 8 — Success message dikhao
          setLocSuccess(`📍 ${city}, ${pincode}`)

          // Step 9 — Loading band karo
          setLocLoading(false)

          // Step 10 — Parent ko batao location mil gayi
          onSelect(detectedLocation)

          // Step 11 — Thodi der baad modal band karo
          setTimeout(() => onClose(), 1200)

        } catch (err) {
          // API call fail ho gayi
          setLocError('Location fetch karne mein problem aayi. Dobara try karo.')
          setLocLoading(false)
        }
      },

      // ERROR — user ne deny kiya ya kuch aur problem
      (error) => {
        setLocLoading(false)

        // Error ke type ke hisaab se alag message
        if (error.code === 1) {
          // User ne permission deny ki
          setLocError('Location permission deny ki. Browser settings mein allow karo.')
        } else if (error.code === 2) {
          // Location detect nahi hui
          setLocError('Location detect nahi hui. GPS on karo.')
        } else if (error.code === 3) {
          // Timeout — bohot time lag gaya
          setLocError('Location timeout ho gayi. Dobara try karo.')
        } else {
          setLocError('Kuch problem aayi. Dobara try karo.')
        }
      },

      // Options — kitna time wait karein
      {
        timeout: 10000,          // 10 second mein nahi mila toh timeout
        maximumAge: 0,           // cached location mat use karo — fresh lo
        enableHighAccuracy: true // GPS use karo — accurate location ke liye
      }
    )
  }

  const handleSelect = (location) => {
    setSelected(location)
    onSelect(location)
    setTimeout(() => onClose(), 300)
  }

  const filtered = popularCities.filter(c =>
    c.city.toLowerCase().includes(search.toLowerCase()) ||
    c.pincode.includes(search)
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop — background ka dark overlay */}
          <motion.div
            className="locmodal__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Box */}
          <motion.div
            className="locmodal"
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.25 }}
          >

            {/* Header */}
            <div className="locmodal__header">
              <div className="locmodal__header-left">
                <MapPin size={20} color="var(--green-primary)" />
                <h2 className="locmodal__title">Select Location</h2>
              </div>
              <motion.button
                className="locmodal__close"
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Search Bar */}
            <div className="locmodal__search">
              <Search size={16} className="locmodal__search-icon" />
              <input
                className="locmodal__search-input"
                placeholder="Search city or pincode..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoFocus
              />
            </div>

            {/* Current Location Button */}
            <motion.button
              className={`locmodal__current ${locLoading ? 'locmodal__current--loading' : ''}`}
              whileHover={!locLoading ? { scale: 1.02 } : {}}
              whileTap={!locLoading ? { scale: 0.98 } : {}}
              onClick={handleCurrentLocation}
              disabled={locLoading}
            >
              {/* Icon — loading ho toh spinner, warna GPS icon */}
              {locLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Loader size={18} color="var(--green-primary)" />
                </motion.div>
              ) : locSuccess ? (
                <Check size={18} color="var(--green-primary)" />
              ) : (
                <Navigation size={18} color="var(--green-primary)" />
              )}

              {/* Text */}
              <div className="locmodal__current-text">
                <span className="locmodal__current-title">
                  {locLoading
                    ? 'Location dhundh rahe hain...'
                    : locSuccess
                    ? locSuccess
                    : 'Use Current Location'}
                </span>
                <span className="locmodal__current-sub">
                  {locLoading
                    ? 'Thoda wait karo...'
                    : locSuccess
                    ? 'Location mil gayi! ✅'
                    : 'GPS se automatic detect karo'}
                </span>
              </div>
            </motion.button>

            {/* Error Message */}
            <AnimatePresence>
              {locError && (
                <motion.div
                  className="locmodal__error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  ⚠️ {locError}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Popular Cities */}
            <div className="locmodal__section">
              <p className="locmodal__section-title">Popular Cities</p>
              <div className="locmodal__cities">
                {filtered.map((loc, i) => (
                  <motion.div
                    key={i}
                    className={`locmodal__city ${selected?.city === loc.city ? 'locmodal__city--selected' : ''}`}
                    onClick={() => handleSelect(loc)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="locmodal__city-emoji">{loc.emoji}</span>
                    <div className="locmodal__city-info">
                      <span className="locmodal__city-name">{loc.city}</span>
                      <span className="locmodal__city-pin">{loc.pincode}</span>
                    </div>
                    {selected?.city === loc.city && (
                      <Check size={16} color="var(--green-primary)" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default LocationModal