import CategoryPage from '../components/shared/CategoryPage'
import { householdData, householdBannerData } from '../data/householdData'

function HouseholdEssentials() {
  return <CategoryPage banner={householdBannerData} products={householdData} />
}
export default HouseholdEssentials