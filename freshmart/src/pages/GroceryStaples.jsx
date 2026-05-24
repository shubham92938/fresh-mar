import CategoryPage from '../components/shared/CategoryPage'
import { groceryStaplesData, groceryStaplesBannerData } from '../data/groceryStaplesData'

function GroceryStaples() {
  return <CategoryPage banner={groceryStaplesBannerData} products={groceryStaplesData} />
}
export default GroceryStaples