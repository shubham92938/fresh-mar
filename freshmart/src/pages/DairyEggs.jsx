import CategoryPage from '../components/shared/CategoryPage'
import { dairyEggsData, dairyEggsBannerData } from '../data/dairyEggsData'

function DairyEggs() {
  return <CategoryPage banner={dairyEggsBannerData} products={dairyEggsData} />
}
export default DairyEggs