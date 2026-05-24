import CategoryPage from '../components/shared/CategoryPage'
import { petCareData, petCareBannerData } from '../data/petCareData'

function PetCare() {
  return <CategoryPage banner={petCareBannerData} products={petCareData} />
}
export default PetCare