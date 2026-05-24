import HeroBanner from '../components/home/HeroBanner'
import PromoCards from '../components/home/PromoCards'
import CategoryCircles from '../components/home/CategoryCircles'
import BestSelling from '../components/home/BestSelling'
import ShopByNeeds from '../components/home/ShopByNeeds'
import '../styles/products.css'
// import { useSearch } from '../context/searchFilter'
// import {allData} from '../data/mockData'
 

function HomePage() {

  return (
    <div className="homepage">

      {/* Hero + Promo Row */}
      <div className="homepage__top">
        <HeroBanner />
        <PromoCards />
      </div>

      {/* Category Circles */}
      <CategoryCircles />

      {/* Best Selling Products */}
      <BestSelling />

      {/* Shop by Needs */}
      <ShopByNeeds />

    </div>
  )
}

export default HomePage