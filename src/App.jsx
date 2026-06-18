import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import './styles/app.css'

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proiecte" element={<Projects />} />
        <Route path="/lucrare/:slug" element={<CaseStudy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
