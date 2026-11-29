import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { href: '#approach', label: 'About' },
  { href: '#services', label: 'Capabilities' },
  { href: '#products', label: 'Work' },
]

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const navH = document.querySelector('#navbar')?.offsetHeight || 80
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-[1000] transition-colors duration-300 ${
          scrolled
            ? 'bg-brand-secondary/95 backdrop-blur-md border-b border-ink/10'
            : 'bg-brand-secondary/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-[76px] flex items-center justify-between gap-6">
          {/* Left Navigation Links (Two26 editorial underline style) */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map(link => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-brand-primary font-semibold' : 'text-ink hover:text-brand-primary'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] bg-brand-primary transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          {/* Center Studio Wordmark */}
          <a
            href="#hero"
            onClick={e => handleNavClick(e, '#hero')}
            className="font-display font-bold text-xl tracking-tight text-ink hover:text-brand-primary transition-colors shrink-0 flex items-center gap-2"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-primary text-brand-white text-xs font-mono font-bold">
              L
            </span>
            <span>LINGOBROZ</span>
          </a>

          {/* Right Hours Badge + Magnetic Pill CTA */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[0.7rem] text-slate-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
              Mon–Fri 10:00 – 17:00 IST
            </span>
            <button
              type="button"
              onClick={onOpenContact}
              className="group relative inline-flex items-center gap-1.5 bg-brand-primary hover:bg-ink text-brand-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2.5 rounded-full bg-brand-white text-ink hover:bg-brand-primary hover:text-brand-white transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[999] flex flex-col justify-center px-8
          bg-brand-secondary/98 backdrop-blur-xl transition-all duration-300
          ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-5 border-l-4 border-brand-primary pl-6">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => handleNavClick(e, link.href)}
              className="font-display text-4xl font-bold uppercase text-ink hover:text-brand-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenContact()
            }}
            className="mt-6 btn btn-primary w-fit"
          >
            Let’s Talk <ArrowUpRight size={16} />
          </button>
        </nav>
      </div>
    </>
  )
}
