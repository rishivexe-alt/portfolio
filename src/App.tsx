import { useEffect } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Work from './components/Work'

export default function App() {
  // The sections don't exist yet when the browser first looks for the #hash,
  // so jump there after the first render, and again once fonts have settled.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    jump()
    document.fonts.ready.then(jump)
  }, [])

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  )
}
