import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Timeline from './components/Timeline'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackgroundShapes from './components/BackgroundShapes'

export default function App(){
  return (
    <div className="min-h-screen">
      <BackgroundShapes />
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-20 space-y-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Timeline />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
