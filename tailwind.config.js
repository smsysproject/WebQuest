/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sql: {
          darkest: '#090d16',
          darker: '#0d1322',
          dark: '#111827',
          card: '#161f33',
          border: '#23304b',
          accent: '#06b6d4', // cian
          accentGlow: '#0891b2',
          emerald: '#10b981', // esmeralda
          amber: '#f59e0b',
          purple: '#8b5cf6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'Consolas', 'monospace']
      }
    },
  },
  plugins: [],
}
