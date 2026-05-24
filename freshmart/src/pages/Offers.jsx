import CategoryPage from '../components/shared/CategoryPage'
import { offersData, offersBannerData } from '../data/offersData'

function Offers() {
  return (
    <CategoryPage
      banner={offersBannerData}
      products={offersData}
    />
  )
}

export default Offers