import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Services from './components/Services'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)

  const handleGoToBrief = () => {
    setContactOpen(false)
    const target = document.querySelector('#contact')
    if (!target) return
    const navH = document.querySelector('#navbar')?.offsetHeight || 80
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - navH,
      behavior: 'smooth',
    })
  }

  return (
    <div className="min-h-screen bg-brand-secondary text-slate-body font-sans">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main>
        <Hero />
        <Approach />
        <Services />
        <Products />
        <Contact />
      </main>
      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onGoToBrief={handleGoToBrief}
      />
    </div>
  )
}
