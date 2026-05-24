import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ShoppingBag, Zap, Gift } from 'lucide-react'
import '../../styles/hero.css'

const slides = [
  {
    id: 1,
    badge: '🌿 Fresh Today',
    title: 'Everything You Need,',
    highlight: 'Delivered Fresh.',
    subtitle: 'Daily essentials, premium quality. Delivered to your doorstep in 30 minutes.',
    cta: 'Shop Now',
    ctaIcon: ShoppingBag,
    gradient: 'linear-gradient(135deg, #1a4a1a 0%, #2d6a2d 50%, #4caf50 100%)',
    accentColor: '#4caf50',
    floatingItems: ['🍎', '🥦', '🍋', '🥕', '🍇', '🌽'],
    tag: 'Free delivery on orders above ₹499',
  },
  {
    id: 2,
    badge: '⚡ Flash Sale',
    title: 'Fresh Deals Every',
    highlight: 'Single Day.',
    subtitle: 'Up to 40% off on fruits, vegetables and daily essentials. Limited time only!',
    cta: 'Grab Deals',
    ctaIcon: Zap,
    gradient: 'linear-gradient(135deg, #1a2a4a 0%, #1a73e8 50%, #42a5f5 100%)',
    accentColor: '#42a5f5',
    floatingItems: ['🧃', '🥛', '🍊', '🫐', '🍓', '🥝'],
    tag: 'Deals refresh every 24 hours',
  },
  {
    id: 3,
    badge: '🎁 Special Offer',
    title: 'Super Saver',
    highlight: 'Combos Are Here.',
    subtitle: 'Handpicked combo packs for every household need. Save more, stress less.',
    cta: 'Explore Combos',
    ctaIcon: Gift,
    gradient: 'linear-gradient(135deg, #4a1a1a 0%, #e53935 50%, #ff7043 100%)',
    accentColor: '#ff7043',
    floatingItems: ['🧴', '🫙', '🍫', '☕', '🧁', '🍕'],
    tag: 'Exclusive bundles — only on FreshMart',
  },
]

function FloatingItem({ emoji, index, accentColor }) {
  const positions = [
    { top: '15%', right: '12%' },
    { top: '60%', right: '6%' },
    { top: '30%', right: '28%' },
    { top: '75%', right: '22%' },
    { top: '10%', right: '42%' },
    { top: '55%', right: '38%' },
  ]

  const pos = positions[index % positions.length]
  const delay = index * 0.3
  const duration = 2.5 + index * 0.4

  return (
    <motion.div
      className="hero__float-item"
      style={{ ...pos, fontSize: `${1.8 + (index % 3) * 0.4}rem` }}
      animate={{
        y: [0, -18, 0],
        rotate: [-5, 5, -5],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {emoji}
    </motion.div>
  )
}

function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const timerRef = useRef(null)

  const startTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      setDirection(1)
      setCurrent(prev => (prev + 1) % slides.length)
    }, 4500)
  }

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  const goTo = (index) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
    startTimer()
  }

  const prev = () => {
    setDirection(-1)
    setCurrent(prev => (prev - 1 + slides.length) % slides.length)
    startTimer()
  }

  const next = () => {
    setDirection(1)
    setCurrent(prev => (prev + 1) % slides.length)
    startTimer()
  }

  const slide = slides[current]
  const CtaIcon = slide.ctaIcon

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
    }),
  }

  return (
    <div className="hero">
      <AnimatePresence custom={direction} mode="sync">
        <motion.div
          key={slide.id}
          className="hero__slide"
          style={{ background: slide.gradient }}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Floating Background Items */}
          <div className="hero__floats">
            {slide.floatingItems.map((emoji, i) => (
              <FloatingItem
                key={i}
                emoji={emoji}
                index={i}
                accentColor={slide.accentColor}
              />
            ))}
          </div>

          {/* Glowing Orb Background */}
          <motion.div
            className="hero__orb"
            style={{ background: slide.accentColor }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Content */}
          <div className="hero__content">

            {/* Badge */}
            <motion.div
              className="hero__badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              style={{ borderColor: slide.accentColor, color: slide.accentColor, background: 'rgba(255,255,255,0.12)' }}
            >
              {slide.badge}
            </motion.div>

            {/* Title */}
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {slide.title}
              <br />
              <span className="hero__title-highlight" style={{ color: slide.accentColor }}>
                {slide.highlight}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="hero__subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {slide.subtitle}
            </motion.p>

            {/* CTA */}
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <motion.button
                className="hero__cta"
                style={{ background: slide.accentColor }}
                whileHover={{ scale: 1.05, boxShadow: `0 8px 30px ${slide.accentColor}60` }}
                whileTap={{ scale: 0.97 }}
              >
                <CtaIcon size={18} />
                {slide.cta}
              </motion.button>

              <div className="hero__tag">
                ✓ {slide.tag}
              </div>
            </motion.div>

          </div>

          {/* Progress Bar */}
          <div className="hero__progress">
            {slides.map((_, i) => (
              <motion.div
                key={i}
                className="hero__progress-bar"
                style={{ background: i === current ? slide.accentColor : 'rgba(255,255,255,0.3)' }}
                animate={{ width: i === current ? '48px' : '8px' }}
                transition={{ duration: 0.4 }}
                onClick={() => goTo(i)}
              />
            ))}
          </div>

        </motion.div>
      </AnimatePresence>

      {/* Arrow Buttons */}
      <motion.button
        className="hero__arrow hero__arrow--left"
        onClick={prev}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft size={22} />
      </motion.button>

      <motion.button
        className="hero__arrow hero__arrow--right"
        onClick={next}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight size={22} />
      </motion.button>

    </div>
  )
}

export default HeroBanner