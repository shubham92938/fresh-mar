import { NavLink } from 'react-router-dom'
import {
  Home, Leaf, Milk, Cookie, GlassWater, ShoppingBag,
  Sparkles, Heart, Baby, PawPrint, Tag, Star,
  PackageOpen, Bookmark, RefreshCw, User
} from 'lucide-react'
import '../../styles/sidebar.css'

const mainNav = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Fruits & Vegetables', path: '/fruits-vegetables', icon: Leaf },
  { label: 'Dairy & Eggs', path: '/dairy-eggs', icon: Milk },
  { label: 'Bakery & Snacks', path: '/bakery-snacks', icon: Cookie },
  { label: 'Beverages', path: '/beverages', icon: GlassWater },
  { label: 'Grocery & Staples', path: '/grocery-staples', icon: ShoppingBag },
  { label: 'Household Essentials', path: '/household-essentials', icon: Sparkles },
  { label: 'Personal Care', path: '/personal-care', icon: Heart },
  { label: 'Baby Care', path: '/baby-care', icon: Baby },
  { label: 'Pet Care', path: '/pet-care', icon: PawPrint },
  { label: 'Offers', path: '/offers', icon: Tag },
  { label: 'New Arrivals', path: '/new-arrivals', icon: Star },
]

const userNav = [
  { label: 'My Orders', path: '/my-orders', icon: PackageOpen },
  { label: 'Wishlist', path: '/wishlist', icon: Bookmark },
  { label: 'Frequently Bought', path: '/frequently-bought', icon: RefreshCw },
  { label: 'Profile', path: '/profile', icon: User },
]

function Sidebar({ isOpen, onLinkClick }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <nav className="sidebar__nav">

        <ul className="sidebar__list">
          {mainNav.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                }
                onClick={onLinkClick}
              >
                <Icon size={17} className="sidebar__link-icon" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="sidebar__divider" />

        <ul className="sidebar__list">
          {userNav.map(({ label, path, icon: Icon }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                }
                onClick={onLinkClick}
              >
                <Icon size={17} className="sidebar__link-icon" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

      </nav>

      <div className="sidebar__promo">
        <p className="sidebar__promo-title">Get 10% OFF</p>
        <p className="sidebar__promo-sub">on your first order</p>
        <div className="sidebar__promo-code">USE: WELCOME10</div>
      </div>

    </aside>
  )
}

export default Sidebar