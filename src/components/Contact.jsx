import { useState } from 'react'
import { useReveal, revealClass } from '../hooks/useReveal'

const SERVICE_PILLS = [
  'Software Engineering', 'UI/UX & Product Design',
  'Digital Marketing & Growth', 'ERP Development',
]

const CAPABILITIES = [
  'Software Engineering & Architecture',
  'UI/UX & Product Design',
  'Digital Marketing & Growth',
  'ERP Development',
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_FORM = { fullName: '', workEmail: '', company: '', projectDetails: '' }
const INITIAL_ERRORS = { fullName: '', workEmail: '', projectDetails: '' }

export default function Contact() {
  const [headerRef, headerVisible] = useReveal()
  const [infoRef, infoVisible] = useReveal()
  const [formRef, formVisible] = useReveal()

  const [form, setForm]           = useState(INITIAL_FORM)
  const [errors, setErrors]       = useState(INITIAL_ERRORS)
  const [selected, setSelected]   = useState(new Set())
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const togglePill = (val) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(val) ? next.delete(val) : next.add(val)
      return next
    })
  }

  const validate = () => {
    const errs = { fullName: '', workEmail: '', projectDetails: '' }
    let ok = true
    if (!form.fullName.trim())                       { errs.fullName = 'Full name is required.'; ok = false }
    else if (form.fullName.trim().length < 2)        { errs.fullName = 'Full name must be at least 2 characters.'; ok = false }
    if (!form.workEmail.trim())                      { errs.workEmail = 'Work email is required.'; ok = false }
    else if (!EMAIL_RE.test(form.workEmail.trim()))  { errs.workEmail = 'Please enter a valid email address.'; ok = false }
    if (!form.projectDetails.trim())                 { errs.projectDetails = 'Project details are required.'; ok = false }
    else if (form.projectDetails.trim().length < 20) { errs.projectDetails = 'Project details must be at least 20 characters.'; ok = false }
    setErrors(errs)
    return ok
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    setErrors(errs => ({ ...errs, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => { setSubmitting(false); setSubmitted(true) }, 900)
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors(INITIAL_ERRORS)
    setSelected(new Set())
    setSubmitted(false)
  }

  const inputCls = (err) =>
    `w-full bg-brand-white border rounded-xl px-4 py-3 text-sm text-ink placeholder-slate-muted
     outline-none transition-colors duration-150
     ${err ? 'border-red-500' : 'border-ink/15 focus:border-brand-primary'}`

  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-secondary">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div ref={headerRef} className={`max-w-3xl mb-16 ${revealClass(headerVisible)}`}>
          <div className="section-label">04 / CONTACT — LET’S TALK</div>
          <h2 className="section-title uppercase">
            Tell us what <span className="text-brand-primary">you’re working on.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20 items-start">

          <div ref={infoRef} className={`pt-2 ${revealClass(infoVisible)}`}>
            <div className="mb-7">
              <div className="font-mono text-[0.72rem] font-bold tracking-[0.16em] uppercase text-slate-muted mb-1">Email</div>
              <a href="mailto:hello.lingooffical@gmail.com" className="font-display text-xl font-bold text-brand-primary hover:text-ink transition-colors">
                hello.lingooffical@gmail.com
              </a>
            </div>
            <div className="mb-7">
              <div className="font-mono text-[0.72rem] font-bold tracking-[0.16em] uppercase text-slate-muted mb-1">Base</div>
              <div className="text-base font-semibold text-ink">Chennai, India • Working Globally</div>
            </div>
            <div className="mb-10">
              <div className="font-mono text-[0.72rem] font-bold tracking-[0.16em] uppercase text-slate-muted mb-2">Response</div>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-ink bg-brand-accent px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                We reply within 24 hours
              </div>
            </div>

            <div className="pt-8 border-t border-ink/15">
              <div className="font-mono text-[0.72rem] font-bold tracking-[0.16em] uppercase text-slate-muted mb-4">We cover</div>
              <ul className="space-y-2.5">
                {CAPABILITIES.map(c => (
                  <li key={c} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                    <span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div ref={formRef} className={revealClass(formVisible, 1)}>

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 bg-brand-white p-6 sm:p-10 rounded-[34px_34px_34px_0]">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Full Name <span className="text-brand-primary">*</span>
                    </label>
                    <input
                      type="text" name="fullName" value={form.fullName}
                      onChange={handleChange} placeholder="Alex Johnson"
                      autoComplete="name" className={inputCls(errors.fullName)}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5">
                      Work Email <span className="text-brand-primary">*</span>
                    </label>
                    <input
                      type="email" name="workEmail" value={form.workEmail}
                      onChange={handleChange} placeholder="alex@company.com"
                      autoComplete="email" className={inputCls(errors.workEmail)}
                    />
                    {errors.workEmail && <p className="mt-1 text-xs text-red-600">{errors.workEmail}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    Company / Project Name
                  </label>
                  <input
                    type="text" name="company" value={form.company}
                    onChange={handleChange} placeholder="Acme Corp / Project Phoenix"
                    autoComplete="organization" className={inputCls(false)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-2">
                    Services Interested In
                  </label>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Select services">
                    {SERVICE_PILLS.map(pill => (
                      <button
                        key={pill} type="button"
                        onClick={() => togglePill(pill)}
                        aria-pressed={selected.has(pill)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer
                          ${selected.has(pill)
                            ? 'bg-brand-primary text-brand-white'
                            : 'bg-brand-secondary text-ink hover:bg-brand-accent'}`}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    Project Details <span className="text-brand-primary">*</span>
                  </label>
                  <textarea
                    name="projectDetails" value={form.projectDetails}
                    onChange={handleChange} rows={5}
                    placeholder="Tell us about your project, timeline, and goals..."
                    className={inputCls(errors.projectDetails) + ' resize-y min-h-[120px]'}
                  />
                  {errors.projectDetails && <p className="mt-1 text-xs text-red-600">{errors.projectDetails}</p>}
                </div>

                <button
                  type="submit" disabled={submitting}
                  className="w-full btn btn-primary py-4 text-sm uppercase tracking-wider justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending…' : 'Send Project Brief ↗'}
                </button>
              </form>

            ) : (
              <div className="flex flex-col items-start text-left p-10 bg-brand-white rounded-[34px_34px_34px_0]">
                <div className="w-12 h-12 bg-brand-primary text-brand-white flex items-center justify-center text-xl font-bold mb-6 rounded-full">
                  ✓
                </div>
                <h3 className="font-display text-3xl font-bold text-ink mb-3">Brief received.</h3>
                <p className="text-sm text-slate-body leading-relaxed max-w-[44ch] mb-8">
                  Thanks for reaching out! We’ll review your project details and get back to you within 24 hours.
                  Keep an eye on <strong className="text-ink">hello.lingooffical@gmail.com</strong>.
                </p>
                <button onClick={handleReset} className="btn btn-ghost">
                  Send another inquiry
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  )
}
