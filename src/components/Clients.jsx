import { Utensils, HeartPulse, Dumbbell } from 'lucide-react'
import { useReveal, revealClass } from '../hooks/useReveal'

const CASE_STUDIES = [
  {
    Icon: Utensils,
    industry: 'UK Hospitality & Cafe Group',
    result: 'Architected and deployed an AWS-hosted QR table-ordering web platform, cutting peak-hour order wait times and streamlining kitchen workflows.',
    tags: ['AWS', 'QR Platform', 'Web App'],
  },
  {
    Icon: HeartPulse,
    industry: 'Healthcare Operations Enterprise',
    result: 'Built custom ERP modules, automated Microsoft SharePoint integrations, and encrypted access tools to secure sensitive daily workflows.',
    tags: ['ERP', 'SharePoint', 'Security'],
  },
  {
    Icon: Dumbbell,
    industry: 'Consumer Fitness & Habit Platforms',
    result: 'Delivered end-to-end backend APIs and cross-platform mobile apps supporting real-time user streaks and role-based coaching.',
    tags: ['Mobile', 'Backend APIs', 'Real-Time'],
  },
]

const CLIENT_LOGOS = [
  { label: 'Hospitality Group', path: <><rect x="8" y="12" width="24" height="16" rx="1" stroke="currentColor" strokeWidth="1.75"/><line x1="40" y1="20" x2="68" y2="20" stroke="currentColor" strokeWidth="1.75"/><circle cx="80" cy="20" r="8" stroke="currentColor" strokeWidth="1.75"/><rect x="96" y="12" width="16" height="16" rx="1" stroke="currentColor" strokeWidth="1.75"/></> },
  { label: 'Healthcare Ops', path: <><polygon points="20,8 36,32 4,32" stroke="currentColor" strokeWidth="1.75" fill="none"/><line x1="48" y1="20" x2="76" y2="20" stroke="currentColor" strokeWidth="1.75"/><rect x="84" y="10" width="28" height="20" rx="1" stroke="currentColor" strokeWidth="1.75"/></> },
  { label: 'Fitness Platform', path: <><circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.75"/><path d="M38 20 Q58 8 78 20 Q58 32 38 20Z" stroke="currentColor" strokeWidth="1.75" fill="none"/><rect x="86" y="10" width="26" height="20" rx="1" stroke="currentColor" strokeWidth="1.75"/></> },
  { label: 'AgriTech Partner', path: <><path d="M8 32 L20 8 L32 32" stroke="currentColor" strokeWidth="1.75" fill="none"/><line x1="12" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="1.75"/><rect x="44" y="10" width="20" height="20" rx="1" stroke="currentColor" strokeWidth="1.75"/><circle cx="92" cy="20" r="10" stroke="currentColor" strokeWidth="1.75"/></> },
  { label: 'Enterprise Client', path: <><rect x="4" y="8" width="32" height="24" rx="1" stroke="currentColor" strokeWidth="1.75"/><path d="M44 12 L64 12 M44 20 L60 20 M44 28 L56 28" stroke="currentColor" strokeWidth="1.75"/><rect x="76" y="10" width="28" height="20" stroke="currentColor" strokeWidth="1.75"/></> },
]

function CaseCard({ item, delay }) {
  const [ref, visible] = useReveal()
  const { Icon } = item
  return (
    <div
      ref={ref}
      className={`group bg-brand-white rounded-editorial p-8 hover:bg-brand-accent/55 transition-colors duration-300 ${revealClass(visible, delay)}`}
    >
      <div className="w-12 h-12 bg-brand-accent flex items-center justify-center text-brand-primary mb-6 group-hover:bg-brand-primary group-hover:text-brand-white transition-colors rounded-2xl">
        <Icon size={20} strokeWidth={2} />
      </div>
      <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink mb-3 group-hover:text-brand-primary transition-colors">
        {item.industry}
      </h3>
      <p className="text-sm text-slate-body leading-relaxed mb-6">{item.result}</p>
      <div className="flex flex-wrap gap-1.5">
        {item.tags.map(t => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Clients() {
  const [headerRef, headerVisible] = useReveal()
  const [logoRef, logoVisible] = useReveal()

  return (
    <section id="clients" className="py-24 md:py-32 bg-brand-accent">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div ref={headerRef} className={`max-w-3xl mb-14 ${revealClass(headerVisible)}`}>
          <div className="section-label">04 / CLIENTS — PROVEN RESULTS</div>
          <h2 className="section-title uppercase">
            Trusted by <span className="text-brand-primary">ambitious teams.</span>
          </h2>
          <p className="text-base md:text-lg text-slate-body max-w-[54ch] leading-relaxed">
            We partner with startups, SMEs, and enterprise teams across global markets to ship reliable systems and measurable growth.
          </p>
        </div>

        {/* Monochrome Logo Strip */}
        <div ref={logoRef} className={`border-t border-b border-ink/15 py-8 mb-14 ${revealClass(logoVisible)}`}>
          <div className="flex flex-wrap items-center justify-between gap-8">
            {CLIENT_LOGOS.map(logo => (
              <div key={logo.label} className="flex flex-col items-center gap-2 opacity-70 hover:opacity-100 hover:text-brand-primary transition-all flex-1 min-w-[110px]">
                <svg viewBox="0 0 120 40" fill="none" className="w-full max-w-[120px] h-10 text-ink">
                  {logo.path}
                </svg>
                <span className="font-mono text-[0.65rem] font-bold text-slate-muted tracking-widest uppercase">{logo.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {CASE_STUDIES.map((item, i) => (
            <CaseCard key={item.industry} item={item} delay={i} />
          ))}
        </div>

      </div>
    </section>
  )
}
