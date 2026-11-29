import { useState, useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useReveal, revealClass } from '../hooks/useReveal'
import MagneticCTA from './MagneticCTA'

function RentalGreenPreview() {
  return (
    <div className="h-56 bg-brand-secondary p-6 flex items-center justify-center">
      <div className="w-full max-w-xs bg-brand-white rounded-2xl p-4">
        <div className="flex items-center justify-between text-[0.65rem] font-mono text-slate-muted mb-3 pb-2 border-b border-ink/10">
          <span>RENTAL-GREEN // PYTHON</span>
          <span className="text-brand-primary font-bold">TRACKING</span>
        </div>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[['18', 'Listings'], ['14', 'Booked'], ['4', 'Open']].map(([v, l]) => (
            <div key={l} className="bg-brand-secondary p-2 text-center rounded-xl">
              <span className="block text-xs font-bold text-ink">{v}</span>
              <span className="block text-[0.55rem] text-slate-muted uppercase">{l}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5">
          {[
            ['Availability Sync', 'ACTIVE'],
            ['Rental Order #104', 'VERIFIED'],
          ].map(([label, status]) => (
            <div key={label} className="flex justify-between text-[0.7rem] px-3 py-1.5 rounded-xl bg-brand-secondary/60 text-ink">
              <span className="font-medium">{label}</span>
              <span className="font-mono font-bold text-brand-primary">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LingoPreview() {
  return (
    <div className="h-56 bg-brand-secondary p-6 flex items-center justify-center">
      <div className="w-full max-w-xs bg-brand-white rounded-2xl p-4">
        <div className="flex items-center justify-between text-[0.65rem] font-mono text-slate-muted mb-3 pb-2 border-b border-ink/10">
          <span>L.I.N.G.O // NLU ENGINE</span>
          <span className="text-brand-primary font-bold">READY</span>
        </div>
        <div className="space-y-2">
          <div className="px-3 py-2 rounded-xl bg-brand-secondary text-[0.7rem] text-slate-body">
            “Route dispatch request &amp; summarize ops status”
          </div>
          <div className="px-3 py-2 rounded-xl bg-brand-accent text-[0.7rem] text-ink font-medium flex items-center justify-between">
            <span>Intent → Operational Guidance</span>
            <span className="font-mono text-[0.6rem] font-bold text-brand-primary">98%</span>
          </div>
          <div className="flex items-center gap-2 text-[0.65rem] font-mono text-slate-muted pt-0.5">
            <span className="w-2 h-2 rounded-full bg-brand-primary" />
            <span>Automated workflow triggered</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResortBookingPreview() {
  return (
    <div className="h-56 bg-brand-secondary p-6 flex items-center justify-center">
      <div className="w-full max-w-xs bg-brand-white rounded-2xl p-4">
        <div className="flex items-center justify-between text-[0.65rem] font-mono text-slate-muted mb-3 pb-2 border-b border-ink/10">
          <span>RESORT // BOOKINGS</span>
          <span className="text-brand-primary font-bold">SCHEDULE</span>
        </div>
        <div className="space-y-1.5">
          {[
            ['Villa Suite — 3 Nights', 'Confirmed', true],
            ['Spa & Dining Order', 'Queued', false],
            ['Guest Check-In 14:00', 'Assigned', false],
          ].map(([item, status, active]) => (
            <div
              key={item}
              className={`flex justify-between text-xs px-3 py-1.5 rounded-xl ${
                active ? 'bg-brand-accent text-ink font-semibold' : 'bg-brand-secondary/50 text-slate-body'
              }`}
            >
              <span>{item}</span>
              <span className="font-mono text-[0.65rem] text-brand-primary font-bold">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const PRODUCTS = [
  {
    category: 'Property Rental Management',
    name: 'Rental-Green',
    desc: 'A Python-based system for streamlined property rental management. It can support property listings, availability tracking, customer inquiries, booking workflows, and rental order records, making it useful for an end-to-end rental management experience.',
    pills: ['Python', 'Booking Workflows', 'Rental Orders'],
    Preview: RentalGreenPreview,
  },
  {
    category: 'AI & Natural Language Operations',
    name: 'L.I.N.G.O',
    desc: 'Language Intelligence for Natural Guidance & Operations is an AI-oriented project that connects natural-language understanding with practical operational guidance. Its purpose may include interpreting user requests, generating intelligent responses, and helping automate or streamline language-driven tasks.',
    pills: ['Natural Language', 'AI Guidance', 'Task Automation'],
    Preview: LingoPreview,
  },
  {
    category: 'Hospitality & Resort Booking',
    name: 'Resort-order-booking',
    desc: 'A booking and order-management application for resorts. It can help customers browse available services or accommodations, place booking requests, manage reservation details, and help resort staff organize orders, guests, and schedules.',
    pills: ['Reservations', 'Order Management', 'Schedules'],
    Preview: ResortBookingPreview,
  },
]

function ProductCard({ product, delay, onSelect }) {
  const [ref, visible] = useReveal()
  const { Preview } = product

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(product)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(product) } }}
      className={`group bg-brand-white rounded-[34px_34px_34px_0] overflow-hidden flex flex-col cursor-pointer
        hover:bg-brand-accent/50 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand-primary
        ${revealClass(visible, delay)}`}
    >
      <Preview />

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="font-mono text-[0.7rem] font-bold tracking-[0.16em] uppercase text-brand-primary">
            {product.category}
          </div>
          <ArrowUpRight size={18} className="text-ink/50 group-hover:text-brand-primary group-hover:rotate-45 transition-all duration-300" />
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-ink mb-3 group-hover:text-brand-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-slate-body leading-relaxed mb-6 flex-1">{product.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {product.pills.map(p => (
            <span key={p} className="tag">
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [headerRef, headerVisible] = useReveal()
  const [activeProduct, setActiveProduct] = useState(null)

  useEffect(() => {
    if (!activeProduct) return
    const onKey = (e) => { if (e.key === 'Escape') setActiveProduct(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeProduct])

  return (
    <section id="products" className="py-24 md:py-32 bg-brand-secondary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 ${revealClass(headerVisible)}`}>
          <div className="max-w-3xl">
            <div className="section-label">03 / SELECTED WORKS — BUILT IN-HOUSE</div>
            <h2 className="section-title uppercase">
              Proprietary platforms.<br />
              <span className="text-brand-primary">Field-tested craft.</span>
            </h2>
            <p className="text-base md:text-lg text-slate-body max-w-[54ch] leading-relaxed">
              Alongside bespoke client engineering, we build scalable software products designed to solve real-world operational bottlenecks.
            </p>
          </div>
          <MagneticCTA href="#contact" variant="dark">
            Discuss a project
          </MagneticCTA>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} product={p} delay={i % 3} onSelect={setActiveProduct} />
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal (Two26 S-003 structure) */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-[1100] bg-ink/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProduct(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-brand-secondary rounded-[34px_34px_34px_0] max-w-xl w-full p-8 md:p-10 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close case study"
              className="absolute top-6 right-6 w-10 h-10 bg-brand-white rounded-full hover:bg-brand-primary hover:text-brand-white flex items-center justify-center text-ink transition-colors"
            >
              <X size={18} />
            </button>
            <div className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-brand-primary mb-2">
              {activeProduct.category}
            </div>
            <h3 className="font-display text-3xl font-bold uppercase text-ink mb-5 pr-10">
              {activeProduct.name}
            </h3>
            <div className="space-y-4 mb-7">
              <div className="p-5 rounded-2xl bg-brand-white">
                <div className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-muted mb-1">
                  The Context &amp; Solution
                </div>
                <p className="text-sm text-slate-body leading-relaxed">{activeProduct.desc}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProduct.pills.map(p => (
                  <span key={p} className="tag bg-brand-white">{p}</span>
                ))}
              </div>
            </div>
            <a
              href="#contact"
              onClick={() => setActiveProduct(null)}
              className="btn btn-primary w-full justify-center"
            >
              Build something similar <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
