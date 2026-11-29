import { motion } from 'framer-motion'

/**
 * Hand-drawn squiggle underline in vibrant orange (#FF5400)
 */
export function SquiggleUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      className={`w-full h-auto overflow-visible ${className}`}
      aria-hidden="true"
    >
      <motion.path
        d="M3 12C35 4 65 16 98 8C130 1 162 15 196 7C222 2 242 11 257 6"
        stroke="#FF5400"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
      />
    </svg>
  )
}

/**
 * Playful Two26-style hand-drawn studio character holding a sign
 */
export function MascotSign({ label = 'ONE PARTNER', className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 180 170"
      fill="none"
      className={className}
      initial={{ rotate: -3, y: 6 }}
      animate={{ rotate: [ -3, 2, -3 ], y: [ 6, 0, 6 ] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      {/* Signboard */}
      <rect
        x="22"
        y="14"
        width="136"
        height="48"
        rx="10"
        fill="#FF5400"
        stroke="#141414"
        strokeWidth="3"
      />
      <text
        x="90"
        y="44"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="700"
        fontFamily="Space Mono, monospace"
        letterSpacing="1.5"
      >
        {label}
      </text>

      {/* Signpost sticks */}
      <path d="M55 62L55 96" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
      <path d="M125 62L125 96" stroke="#141414" strokeWidth="3" strokeLinecap="round" />

      {/* Character head */}
      <circle cx="90" cy="112" r="24" fill="#FFFFFF" stroke="#141414" strokeWidth="3" />
      {/* Eyes */}
      <circle cx="82" cy="108" r="2.8" fill="#141414" />
      <circle cx="98" cy="108" r="2.8" fill="#141414" />
      {/* Playful smile */}
      <path
        d="M81 118C85 123 95 123 99 118"
        stroke="#141414"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Blush cheeks */}
      <circle cx="74" cy="114" r="3" fill="#FF5400" opacity="0.45" />
      <circle cx="106" cy="114" r="3" fill="#FF5400" opacity="0.45" />

      {/* Hands gripping the sign */}
      <circle cx="55" cy="94" r="6" fill="#FFFFFF" stroke="#141414" strokeWidth="3" />
      <circle cx="125" cy="94" r="6" fill="#FFFFFF" stroke="#141414" strokeWidth="3" />

      {/* Shoulders */}
      <path
        d="M58 154C58 138 72 134 90 134C108 134 122 138 122 154"
        fill="#FFE9DE"
        stroke="#141414"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}

/**
 * Rotating Starburst Studio Badge
 */
export function StarburstBadge({ text = '24H SLA', className = '' }) {
  return (
    <div className={`relative inline-flex items-center justify-center w-20 h-20 ${className}`}>
      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <path
          d="M50 2L59 18L76 9L75 27L94 28L84 44L99 54L83 63L91 80L73 79L72 97L56 87L46 100L37 85L20 93L21 75L3 74L13 58L0 48L15 39L7 22L25 23L26 5L42 15L50 2Z"
          fill="#FF5400"
          stroke="#141414"
          strokeWidth="2.5"
        />
      </motion.svg>
      <span className="absolute font-mono text-[0.62rem] font-bold text-white tracking-wider text-center leading-tight pointer-events-none">
        {text}
      </span>
    </div>
  )
}
