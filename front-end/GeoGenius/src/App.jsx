import React, { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Details from './pages/Details'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CompareProvider } from './components/CompareContext'


function App() {
  return (
    <CompareProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/details/" element={<Details />} />
        </Routes>
      </Router>
    </CompareProvider>
  )
}

export default App
