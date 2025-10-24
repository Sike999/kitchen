import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Catalogue from './catalogue.jsx'
import Category from './category.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalogue />} />
        <Route path="/category/:categoryName" element={<Category />} />
        <Route path="/category/App/:mealName" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
