import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Mail, MapPin, Clock } from 'lucide-react'

export default function ContactModal({ open, onClose, onGoToBrief }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[1100] bg-ink/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-brand-secondary rounded-editorial p-8 md:p-10 text-ink"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-brand-white text-ink hover:bg-brand-primary hover:text-brand-white flex items-center justify-center transition-colors"
            >
              <X size={18} />
            </button>

            <div className="font-mono text-[0.7rem] font-bold tracking-[0.2em] uppercase text-brand-primary mb-3">
              LET’S TALK
            </div>
            <h2
              id="contact-modal-title"
              className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight leading-[0.95] text-ink mb-4 pr-10"
            >
              Ready when you are.
            </h2>
            <p className="text-sm text-slate-body leading-relaxed mb-7">
              Bring us a single challenge or a whole transformation—we reply within 24 hours.
            </p>

            <div className="space-y-3 mb-7">
              <a
                href="mailto:hello.lingooffical@gmail.com"
                className="flex items-center justify-between p-4 rounded-2xl bg-brand-white hover:bg-brand-accent transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                    <Mail size={16} />
                  </span>
                  <div>
                    <div className="font-mono text-[0.65rem] uppercase tracking-wider text-slate-muted">
                      Direct Email
                    </div>
                    <div className="font-display font-bold text-base text-ink group-hover:text-brand-primary transition-colors">
                      hello.lingooffical@gmail.com
                    </div>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-brand-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-brand-white flex items-center gap-3">
                  <MapPin size={16} className="text-brand-primary shrink-0" />
                  <div className="text-xs font-medium text-ink">Chennai, India • Global</div>
                </div>
                <div className="p-4 rounded-2xl bg-brand-white flex items-center gap-3">
                  <Clock size={16} className="text-brand-primary shrink-0" />
                  <div className="text-xs font-medium text-ink">24h Response SLA</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGoToBrief}
                className="btn btn-primary flex-1 justify-center"
              >
                Fill Project Brief <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
