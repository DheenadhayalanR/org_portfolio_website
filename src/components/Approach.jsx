import { useEffect, useRef } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'

const PILLARS = [
  {
    num: '01',
    title: 'Unified Execution',
    desc: 'Engineering, design, marketing, and operations operate under one roof with zero vendor handoff delays.',
  },
  {
    num: '02',
    title: 'Measurable Outcomes',
    desc: 'Every sprint, campaign, and deployment is tied directly to business velocity and ROI.',
  },
  {
    num: '03',
    title: 'Full-Lifecycle Ownership',
    desc: 'From initial architecture and launch to ongoing support and technical mentorship, we stay invested.',
  },
]

const STATS = [
  { target: 4,    label: 'Core Capabilities'  },
  { target: 3,    label: 'In-House Products'  },
  { target: 24,   label: 'Hr Response SLA'    },
  { target: null, text: 'GLOBAL', label: 'Delivery Footprint' },
]

function CounterStat({ stat }) {
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    if (!stat.target) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        const duration = 1200
        const start = performance.now()
        const easeOut = t => 1 - Math.pow(1 - t, 3)
        const tick = now => {
          const progress = Math.min((now - start) / duration, 1)
          el.textContent = Math.round(easeOut(progress) * stat.target)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        observer.unobserve(el)
      }
    }, { threshold: 0.5 })

    observer.observe(el)
    return () => observer.disconnect()
  }, [stat.target])

  return (
    <div className="flex-1 py-8 px-6 text-left hover:bg-brand-secondary/70 transition-colors duration-200 border-b sm:border-b-0 sm:border-r border-ink/10 last:border-b-0 last:border-r-0">
      {stat.text ? (
        <span className="block font-display text-2xl sm:text-3xl font-bold text-brand-primary leading-none mb-2">
          {stat.text}
        </span>
      ) : (
        <span
          ref={ref}
          className="block font-display text-[clamp(2.25rem,3.8vw,3.25rem)] font-bold text-brand-primary leading-none mb-2"
        >
          0
        </span>
      )}
      <span className="font-mono text-[0.7rem] font-bold text-ink tracking-widest uppercase">{stat.label}</span>
    </div>
  )
}

export default function Approach() {
  const [leftRef, leftVisible] = useReveal()
  const [statRef, statVisible] = useReveal()

  return (
    <section id="approach" className="py-24 md:py-32 bg-brand-accent">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-20 items-start">

          <div ref={leftRef} className={revealClass(leftVisible)}>
            <div className="section-label">01 / A BIT ABOUT US — STUDIO ETHOS</div>
            <h2 className="section-title uppercase">
              Pretty is not a strategy.<br />
              <span className="text-brand-primary">Execution is.</span>
            </h2>
            <p className="text-base md:text-lg text-slate-body leading-relaxed mt-6 max-w-[46ch] mb-8">
              Simplify if it can be simple. Bring us a single challenge or a whole transformation—our teams join strategy, digital products, and real-world operations to create progress you can measure.
            </p>
            <div className="flex flex-wrap gap-2">
              {PILLARS.map(p => (
                <span key={p.num} className="px-4 py-1.5 rounded-full bg-brand-white text-xs font-mono font-bold text-ink">
                  {p.title}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col rounded-[34px_34px_0_34px] overflow-hidden bg-brand-white">
            {PILLARS.map((p, i) => {
              const [ref, visible] = useReveal()
              return (
                <div
                  key={p.num}
                  ref={ref}
                  className={`group flex gap-6 py-7 px-7 border-b border-ink/10 last:border-b-0 hover:bg-brand-secondary/60 transition-colors duration-200 ${revealClass(visible, i)}`}
                >
                  <span className="font-mono text-xs font-bold text-brand-white bg-brand-primary px-3 py-1 rounded-full h-fit">
                    {p.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase text-ink mb-2 group-hover:text-brand-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-body leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Flat Editorial Stat Bar */}
        <div
          ref={statRef}
          className={`flex flex-col sm:flex-row bg-brand-white rounded-2xl overflow-hidden ${revealClass(statVisible)}`}
        >
          {STATS.map((s, i) => (
            <CounterStat key={i} stat={s} />
          ))}
        </div>

      </div>
    </section>
  )
}
