import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Layers, Activity, CheckCircle2 } from 'lucide-react'
import { SquiggleUnderline } from './StudioArt'
import MagneticCTA from './MagneticCTA'

const MARQUEE_ITEMS = [
  'STRATEGY + DESIGN',
  'CUSTOM ENGINEERING',
  'BRAND SYSTEMS',
  'GROWTH & SEO',
  '2D & MOTION',
  'ERP AUTOMATION',
  'FINAL-MILE OPS',
]

const SYSTEM_TABS = [
  {
    id: 'eng',
    label: 'Engineering',
    metric: '99.98% Uptime',
    detail: 'High-availability APIs, cloud-native web apps & cross-platform mobile systems.',
    nodes: ['API Gateway', 'PostgreSQL Cluster', 'Edge CDN'],
  },
  {
    id: 'growth',
    label: 'Growth',
    metric: '3.4× ROAS',
    detail: 'Performance acquisition, full-funnel SEO, and conversion-engineered product UI.',
    nodes: ['Search Engine', 'Paid Social', 'Analytics'],
  },
  {
    id: 'ops',
    label: 'Operations',
    metric: '< 24h SLA',
    detail: 'Final-mile deployment, ERP automation, and hands-on technical mentorship.',
    nodes: ['ERP Vault', 'Field Dispatch', 'IT Support'],
  },
]

export default function Hero() {
  const [activeTab, setActiveTab] = useState('eng')
  const current = SYSTEM_TABS.find(t => t.id === activeTab) || SYSTEM_TABS[0]

  const handleScroll = (href) => (e) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    const navH = document.querySelector('#navbar')?.offsetHeight || 80
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative bg-brand-secondary text-ink pt-[88px] overflow-hidden">
      {/* Two26-style Full-Width Editorial Hero Statement */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 md:pt-20 pb-14 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-bold tracking-[0.18em] uppercase text-ink bg-brand-white px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
              DIGITAL, MEET PHYSICAL
            </div>
            <span className="font-mono text-xs text-slate-muted uppercase tracking-widest">
              Independent Studio • Chennai • Global
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.4rem,9vw,8.2rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em] text-brand-primary mb-10">
            One partner.<br />
            <span className="relative inline-block text-ink">
              Every moving
              <SquiggleUnderline className="absolute -bottom-2 left-0 w-full" />
            </span>{' '}
            part.
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2">
            <p className="text-base md:text-xl text-slate-body max-w-[48ch] leading-relaxed">
              Pretty is not a strategy. We fuse <strong className="text-ink font-semibold">engineering, creative craft, and real-world operations</strong> so ambitious businesses ship faster—from first line of code to final mile.
            </p>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <MagneticCTA href="#contact" onClick={handleScroll('#contact')} variant="primary">
                Start a project
              </MagneticCTA>
              <a
                href="#products"
                onClick={handleScroll('#products')}
                className="btn btn-ghost"
              >
                See our work <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Vibrant Orange Studio Marquee Strip */}
      <div className="bg-brand-primary text-brand-white py-3.5 overflow-hidden" aria-label="Service capabilities">
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-8 shrink-0">
              <span className="font-display text-sm md:text-base font-bold tracking-[0.16em] uppercase">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-brand-white/60" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Two26 Showcase Strip (section-slider-showcase): Interactive Studio OS */}
      <div className="bg-brand-white py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="bg-brand-secondary rounded-[34px_34px_34px_0] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.7rem] font-bold tracking-[0.18em] uppercase text-brand-primary">
                  LINGOBROZ // STUDIO OS
                </span>
                <span className="font-mono text-[0.65rem] font-bold text-brand-white bg-brand-primary px-3 py-0.5 rounded-full">
                  LIVE SYNC
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {SYSTEM_TABS.map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                      activeTab === tab.id
                        ? 'bg-ink text-brand-white'
                        : 'bg-brand-white text-ink hover:bg-brand-accent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="font-display text-2xl md:text-3xl font-bold uppercase text-ink mb-2">
                  {current.label} Pipeline
                </div>
                <p className="text-sm text-slate-body leading-relaxed">
                  {current.detail}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {current.nodes.map((node, i) => (
                <div
                  key={node}
                  className="bg-brand-white rounded-2xl p-5 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    {i === 0 ? (
                      <Layers size={18} className="text-brand-primary" />
                    ) : (
                      <Activity size={18} className="text-brand-primary" />
                    )}
                    <span className="font-mono text-[0.65rem] font-bold text-brand-primary bg-brand-accent px-2.5 py-0.5 rounded-full">
                      {current.metric}
                    </span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-base text-ink mb-1">{node}</div>
                    <span className="inline-flex items-center gap-1 text-[0.65rem] font-mono font-bold text-slate-muted">
                      <CheckCircle2 size={12} className="text-brand-primary" /> READY
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
