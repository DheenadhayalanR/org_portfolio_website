import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function MagneticCTA({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22
    setOffset({ x, y })
  }

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 })

  const base =
    variant === 'primary'
      ? 'bg-brand-primary text-brand-white hover:bg-ink'
      : variant === 'dark'
      ? 'bg-ink text-brand-white hover:bg-brand-white hover:text-ink'
      : 'bg-brand-white text-ink border border-ink/20 hover:border-ink hover:bg-brand-accent'

  const content = (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 18 }}
      className={`group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer select-none ${base} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        size={16}
        className="group-hover:rotate-45 transition-transform duration-300 shrink-0"
      />
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} onClick={onClick} className="inline-block">
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {content}
    </button>
  )
}
