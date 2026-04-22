import { useState } from 'react'
import Navbar from './pages/Navbar'
import Hero from './pages/Hero'
import About from './pages/AboutUs'
import Footer from './pages/Footer'
import Services from './pages/Services'
import CTA from './pages/CTA'
import Features from './pages/Features'
import About2 from './pages/About'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Hero/>
      <About2/>
      <Features/>
      <About/>
      <CTA/>
      {/* <Services/> */}
      {/* <Footer/> */}
      {/* <Hero/> */}
    </>
  )
}

export default App