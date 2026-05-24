 import CategoryPage from '../components/shared/CategoryPage'
import { newArrivalsBannerData , newArrivalsData  } from '../data/newArrivalsData'

function NewArrivals() {
  return (
    <CategoryPage
      banner={newArrivalsBannerData}
      products={newArrivalsData}
    />
  )
}

export default NewArrivals