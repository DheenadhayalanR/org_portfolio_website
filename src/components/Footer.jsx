import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { href: '#approach', label: 'About' },
  { href: '#services', label: 'Capabilities' },
  { href: '#products', label: 'Work' },
  { href: '#contact',  label: 'Contact' },
]

const handleClick = (href) => (e) => {
  e.preventDefault()
  const target = document.querySelector(href)
  if (!target) return
  const navH = document.querySelector('#navbar')?.offsetHeight || 80
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' })
}

export default function Footer({ onOpenContact }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-primary text-brand-white pt-20 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col gap-12">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-lg">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-white/80 mb-3">
              Ready when you are
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase leading-[0.95] tracking-tight mb-6">
              Technology, creativity &amp; operations. In sync.
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-brand-white text-sm font-bold uppercase tracking-wider hover:bg-brand-white hover:text-ink transition-colors"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
              </button>
              <a
                href="mailto:hello.lingooffical@gmail.com"
                className="inline-flex items-center gap-2 text-base font-display font-bold text-brand-white hover:text-ink transition-colors"
              >
                hello.lingooffical@gmail.com <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2.5" aria-label="Footer navigation">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleClick(link.href)}
                className="px-4 py-2 rounded-full border border-brand-white/30 text-sm font-medium text-brand-white hover:bg-brand-white hover:text-ink transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Signature Two26-inspired Oversized Wordmark */}
        <motion.div
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="pt-4 select-none"
        >
          <motion.div
            whileHover={{ scale: 1.015, y: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            className="font-display font-bold uppercase text-[clamp(3.2rem,13vw,11rem)] leading-[0.84] tracking-[-0.04em] text-brand-secondary cursor-default"
          >
            <span className="text-ink">L·</span>LINGOBROZ
          </motion.div>
        </motion.div>

        <div className="flex flex-wrap justify-between items-center gap-4 pt-6 border-t border-brand-white/25">
          <p className="font-mono text-xs text-brand-white/85">© {year} LINGO BROZ. All rights reserved.</p>
          <p className="font-mono text-xs text-brand-white/85">Chennai, India • Global Delivery</p>
        </div>

      </div>
    </footer>
  )
}
