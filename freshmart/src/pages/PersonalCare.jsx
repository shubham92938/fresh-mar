import CategoryPage from '../components/shared/CategoryPage'
import { personalCareData, personalCareBannerData } from '../data/personalCareData'

function PersonalCare() {
  return <CategoryPage banner={personalCareBannerData} products={personalCareData} />
}
export default PersonalCare