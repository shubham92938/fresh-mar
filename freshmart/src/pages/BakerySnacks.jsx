import CategoryPage from '../components/shared/CategoryPage'
import { bakerySnacksData, bakerySnacksBannerData } from '../data/bakerySnacksData'

function BakerySnacks() {
  return <CategoryPage banner={bakerySnacksBannerData} products={bakerySnacksData} />
}
export default BakerySnacks