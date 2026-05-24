import CategoryPage from '../components/shared/CategoryPage'
import { fruitsVegetablesData, fruitsVegetablesBannerData } from '../data/fruitsVegetablesData'

function FruitsVegetables() {
  return <CategoryPage banner={fruitsVegetablesBannerData} products={fruitsVegetablesData} />
}
export default FruitsVegetables