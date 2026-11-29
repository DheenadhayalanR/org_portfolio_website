/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#FF5400',
        'brand-secondary': '#F8EEE8',
        'brand-white': '#FDF8F5',
        'brand-accent': '#F9E2E1',
        'brand-muted': '#F2E3DA',
        'blush': '#F8EEE8',
        'blush-deep': '#F2E3DA',
        'cool-border': '#E4D4CB',
        'royal': '#FF5400',
        'royal-dark': '#E04800',
        'royal-soft': '#F9E2E1',
        'cta': '#FF5400',
        'cta-hover': '#E04800',
        'ink': '#141414',
        'slate-body': '#333333',
        'slate-muted': '#6B625D',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        'editorial': '28px 28px 28px 0px',
        'editorial-sm': '18px 18px 0px 18px',
      },
    },
  },
  plugins: [],
}
