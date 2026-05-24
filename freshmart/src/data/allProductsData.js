import { fruitsVegetablesData } from './fruitsVegetablesData'
import { dairyEggsData } from './dairyEggsData'
import { bakerySnacksData } from './bakerySnacksData'
import { beveragesData } from './beveragesData'
import { groceryStaplesData } from './groceryStaplesData'
import { householdData } from './householdData'
import { personalCareData } from './personalCareData'
import { babyCareData } from './babyCareData'
import { petCareData } from './petCareData'
import { offersData } from './offersData'
import { newArrivalsData } from './newArrivalsData'

export const allProductsData = [
  ...fruitsVegetablesData.map(p => ({ ...p, page: '/fruits-vegetables', pageLabel: 'Fruits & Vegetables' })),
  ...dairyEggsData.map(p => ({ ...p, page: '/dairy-eggs', pageLabel: 'Dairy & Eggs' })),
  ...bakerySnacksData.map(p => ({ ...p, page: '/bakery-snacks', pageLabel: 'Bakery & Snacks' })),
  ...beveragesData.map(p => ({ ...p, page: '/beverages', pageLabel: 'Beverages' })),
  ...groceryStaplesData.map(p => ({ ...p, page: '/grocery-staples', pageLabel: 'Grocery & Staples' })),
  ...householdData.map(p => ({ ...p, page: '/household-essentials', pageLabel: 'Household Essentials' })),
  ...personalCareData.map(p => ({ ...p, page: '/personal-care', pageLabel: 'Personal Care' })),
  ...babyCareData.map(p => ({ ...p, page: '/baby-care', pageLabel: 'Baby Care' })),
  ...petCareData.map(p => ({ ...p, page: '/pet-care', pageLabel: 'Pet Care' })),
  ...offersData.map(p => ({ ...p, page: '/offers', pageLabel: 'Offers' })),
  ...newArrivalsData.map(p => ({ ...p, page: '/new-arrivals', pageLabel: 'New Arrivals' })),
]