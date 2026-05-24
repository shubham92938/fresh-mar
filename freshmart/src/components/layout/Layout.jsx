import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import Sidebar from './Sidebar'
import '../../styles/layout.css'

const flipVariants = {
  initial: { rotateY: 90, opacity: 0, scale: 0.95, transformOrigin: 'left center' },
  animate: { rotateY: 0, opacity: 1, scale: 1, transformOrigin: 'left center' },
  exit: { rotateY: -90, opacity: 0, scale: 0.95, transformOrigin: 'right center' },
}

const flipTransition = { duration: 0.5, ease: [0.4, 0, 0.2, 1] }

function Layout() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const closeSidebar = () => setSidebarOpen(false)
  const toggleSidebar = () => setSidebarOpen(prev => !prev)

  return (
    <div className="layout">
      <Header onMenuClick={toggleSidebar} sidebarOpen={sidebarOpen} />
      <div className="layout__body">

        {/* Mobile Backdrop — sidebar ke peeche */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              className="layout__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
            />
          )}
        </AnimatePresence>

        <Sidebar
          isOpen={sidebarOpen}
          onLinkClick={closeSidebar}
        />

        <main className="layout__main">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={flipVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={flipTransition}
              className="layout__page"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

      </div>
    </div>
  )
}

export default Layout