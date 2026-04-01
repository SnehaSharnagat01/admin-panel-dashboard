import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SideNav from './components/SideNav'
import TopNav from './components/TopNav'

// Screens (Inhe aapko create karna hoga)
import Analytic from './screen/analytic'
import ECommerce from './screen/ecommerce'
import Crypto from './screen/crypto'
import UIElements from './screen/Uielements'

const App = () => {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar hamesha visible rahega */}
        <SideNav />
        
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 bg-[#F5F7FB]">
          <TopNav />
          
          {/* Main Content Area jaha screens change hongi */}
          <main className="p-4">
            <Routes>
              {/* Default route analytics par set hai */}
              <Route path="/" element={<Analytic />} />
              <Route path="/analytics" element={<Analytic />} />
              <Route path="/ecommerce" element={<ECommerce />} />
              <Route path="/crypto" element={<Crypto />} />
              <Route path="/ui-elements" element={<UIElements />} />
              
              {/* Baaki pages (Invoice, Task, etc.) ke liye bhi isi tarah routes banenge */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
