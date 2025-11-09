import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dominion: {
          bg: '#0b0f17',
          surface: '#121826',
          primary: '#7c3aed',
          accent: '#22d3ee',
          warn: '#f59e0b',
          ok: '#34d399',
        },
      },
      boxShadow: {
        glow: '0 0 0 2px rgba(124,58,237,0.35), 0 0 24px rgba(34,211,238,0.25)'
      }
    },
  },
  plugins: [],
}
export default config
