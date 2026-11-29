import { useState, useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { useReveal, revealClass } from '../hooks/useReveal'

const SERVICES = [
  {
    num: '01',
    name: 'Software Engineering & Architecture',
    desc: 'Custom web applications, cross-platform mobile apps, scalable backend systems, and high-availability APIs.',
    tags: ['Web Apps', 'Mobile', 'APIs'],
  },
  {
    num: '02',
    name: 'UI/UX & Product Design',
    desc: 'Research-backed user interfaces, interactive design systems, and brand identities crafted for clarity and conversion.',
    tags: ['UX Research', 'Design Systems', 'Branding'],
  },
  {
    num: '03',
    name: 'Digital Marketing & Growth',
    desc: 'Full-funnel content strategy, SEO, and audience growth engines that build lasting market authority.',
    tags: ['SEO', 'Content', 'Growth'],
  },
  {
    num: '04',
    name: 'ERP Development',
    desc: 'Custom ERP modules, encrypted credential vaults, automated workflows, and enterprise system integrations.',
    tags: ['ERP Modules', 'Automation', 'Integrations'],
  },
]

function ServiceRow({ service, index, onSelect }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      onClick={() => onSelect(service)}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(service) } }}
      className={`group grid grid-cols-[3rem_1fr_auto] md:grid-cols-[4rem_1.2fr_1.4fr_auto_2.5rem] gap-4 md:gap-8
        items-center py-7 px-4 md:px-6 border-b border-ink/15 cursor-pointer
        hover:bg-brand-white transition-colors duration-200
        ${revealClass(visible, Math.min(index, 3))}`}
    >
      <span className="font-mono text-xs font-bold tracking-widest text-brand-primary">
        {service.num}
      </span>

      <h3 className="font-display text-lg md:text-2xl font-bold uppercase tracking-tight text-ink group-hover:text-brand-primary transition-colors">
        {service.name}
      </h3>

      <p className="hidden md:block text-sm text-slate-body leading-relaxed">
        {service.desc}
      </p>

      <div className="hidden lg:flex flex-wrap gap-1.5 justify-end">
        {service.tags.map(t => (
          <span key={t} className="tag group-hover:bg-brand-accent transition-colors">
            {t}
          </span>
        ))}
      </div>

      <span className="w-10 h-10 rounded-full bg-brand-white group-hover:bg-brand-primary group-hover:text-brand-white flex items-center justify-center transition-all duration-300 justify-self-end">
        <ArrowUpRight
          size={16}
          className="group-hover:rotate-45 transition-transform duration-300"
        />
      </span>
    </div>
  )
}

export default function Services() {
  const [headerRef, headerVisible] = useReveal()
  const [activeService, setActiveService] = useState(null)

  useEffect(() => {
    if (!activeService) return
    const onKey = (e) => { if (e.key === 'Escape') setActiveService(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeService])

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div ref={headerRef} className={`max-w-3xl mb-14 ${revealClass(headerVisible)}`}>
          <div className="section-label">02 / CAPABILITIES — WHAT WE DO</div>
          <h2 className="section-title uppercase">
            Four capabilities.<br />
            <span className="text-brand-primary">One connected ecosystem.</span>
          </h2>
          <p className="text-base md:text-lg text-slate-body max-w-[54ch] leading-relaxed">
            From brand collateral and product design to cloud engineering and final-mile logistics, we connect the moving parts that keep business shipping.
          </p>
        </div>

        <div className="border-t border-ink/15">
          {SERVICES.map((s, i) => (
            <ServiceRow key={s.num} service={s} index={i} onSelect={setActiveService} />
          ))}
        </div>
      </div>

      {/* Flat Editorial Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-[1100] bg-ink/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveService(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-brand-secondary rounded-editorial max-w-lg w-full p-8 md:p-10 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveService(null)}
              aria-label="Close modal"
              className="absolute top-6 right-6 w-10 h-10 bg-brand-white rounded-full hover:bg-brand-primary hover:text-brand-white flex items-center justify-center text-ink transition-colors"
            >
              <X size={18} />
            </button>
            <div className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-brand-primary mb-2">
              CAPABILITY {activeService.num}
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold uppercase text-ink mb-4 pr-10">
              {activeService.name}
            </h3>
            <div className="border-t border-ink/15 my-4" />
            <p className="text-sm text-slate-body leading-relaxed mb-6">{activeService.desc}</p>
            <div className="flex flex-wrap gap-2 mb-7">
              {activeService.tags.map(t => (
                <span key={t} className="tag bg-brand-white">{t}</span>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setActiveService(null)}
              className="btn btn-primary w-full justify-center"
            >
              Discuss this capability <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
