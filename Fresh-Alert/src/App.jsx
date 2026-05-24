import React, { useDebugValue, useState } from 'react'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import ProductsPage from "../src/Pages/ProductsPage/ProductsPage";
import MainPage from './Pages/MainPage/MainPage'
import Dashboard from './Pages/DashboardPage/Dashboard'
import AlertsPage from './Pages/Alerts/AlertsPage';
import CalendarPage from "./Pages/Calendar/CalendarPage";
import ReportsPage from "./Pages/Reports/ReportsPage"; 
import CategoriesPage from './Pages/Categories/CategoriesPage';
import BulkUploadPage from './Pages/BulkUpload/BulkUploadPage'; 
function App () {
  
  return ( 
    
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage/>}>
          <Route path="/" element={<Dashboard/>}></Route>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/Alert" element={<AlertsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/stock-bulk" element={<BulkUploadPage />} />
          
          </Route>
          </Routes>
        
      </BrowserRouter>
    </div>
  )
}

export default App