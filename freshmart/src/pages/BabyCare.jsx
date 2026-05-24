import CategoryPage from '../components/shared/CategoryPage'
import { babyCareData, babyCareBannerData } from '../data/babyCareData'

function BabyCare() {


  
  return <CategoryPage banner={babyCareBannerData} products={babyCareData} />
}
export default BabyCare