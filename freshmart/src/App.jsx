import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import FruitsVegetables from './pages/FruitsVegetables'
import DairyEggs from './pages/DairyEggs'
import BakerySnacks from './pages/BakerySnacks'
import Beverages from './pages/Beverages'
import GroceryStaples from './pages/GroceryStaples'
import HouseholdEssentials from './pages/HouseholdEssentials'
import PersonalCare from './pages/PersonalCare'
import BabyCare from './pages/BabyCare'
import PetCare from './pages/PetCare'
import Offers from './pages/Offers'
import NewArrivals from './pages/NewArrivals'
import MyOrders from './pages/MyOrders'
import Wishlist from './pages/Wishlist'
import FrequentlyBought from './pages/FrequentlyBought'
import { CartProvider } from './context/CartContext'
import { SearchProvider } from './context/searchFilter'
import Cart from './pages/Cart'
import Profile from './pages/profile'

function App() {
  
  return (
        <BrowserRouter>
      <SearchProvider>
    <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/fruits-vegetables" element={<FruitsVegetables />} />
            <Route path="/dairy-eggs" element={<DairyEggs />} />
            <Route path="/bakery-snacks" element={<BakerySnacks />} />
            <Route path="/beverages" element={<Beverages />} />
            <Route path="/grocery-staples" element={<GroceryStaples />} />
            <Route path="/household-essentials" element={<HouseholdEssentials />} />
            <Route path="/personal-care" element={<PersonalCare />} />
            <Route path="/baby-care" element={<BabyCare />} />
            <Route path="/pet-care" element={<PetCare />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/new-arrivals" element={<NewArrivals />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/frequently-bought" element={<FrequentlyBought />} />
            <Route path="/cart" element={<Cart />} />
            <Route path='/profile' element={<Profile/>}/>
          </Route>
        </Routes>
    </CartProvider>
      </SearchProvider>
      </BrowserRouter>
  )
}

export default App