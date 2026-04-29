import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marketplace from './pages/Marketplace'
import Skills from './pages/Skills'
import Collaboration from './pages/Collaboration'
import Signup from './pages/Signup'

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/collaboration" element={<Collaboration />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App