import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar'
import Hero from './pages/Hero'
import FinalAbout from './pages/FinalAbout'
import ContactForm from './pages/ContactForm'
import Services from './pages/Services'
import Footer from './pages/Footer'
import './App.css'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <FinalAbout />
            <Services/>
            <ContactForm/>
          </>
        } />
        <Route path="/services" element={
          <>
            <Services/>
            <ContactForm/>
          </>
        } />
        <Route path="/about" element={<FinalAbout />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
