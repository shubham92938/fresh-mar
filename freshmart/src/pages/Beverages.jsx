import CategoryPage from '../components/shared/CategoryPage'
import { beveragesData, beveragesBannerData } from '../data/beveragesData'

function Beverages() {
  return <CategoryPage banner={beveragesBannerData} products={beveragesData} />
}
export default Beverages