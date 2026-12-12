import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

// Pages
import HomePage from './pages/HomePage'
import MedicalClinicSEO from './pages/services/MedicalClinicSEO'
import GoogleMaps3PackSEO from './pages/services/GoogleMaps3PackSEO'
import ArchiveDigitizationSEO from './pages/services/ArchiveDigitizationSEO'
import GenerativeEngineOptimization from './pages/services/GenerativeEngineOptimization'
import GuptaClinicCaseStudy from './pages/case-studies/GuptaClinicCaseStudy'
import WorldFocusCaseStudy from './pages/case-studies/WorldFocusCaseStudy'
import About from './pages/About'

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return null
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/medical-clinic-seo" element={<MedicalClinicSEO />} />
            <Route path="/services/google-maps-3pack" element={<GoogleMaps3PackSEO />} />
            <Route path="/services/archive-digitization" element={<ArchiveDigitizationSEO />} />
            <Route path="/services/generative-engine-optimization" element={<GenerativeEngineOptimization />} />
            <Route path="/case-studies/gupta-clinic" element={<GuptaClinicCaseStudy />} />
            <Route path="/case-studies/world-focus-archive" element={<WorldFocusCaseStudy />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  )
}
