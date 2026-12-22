/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mineral: {
          white: '#F4F3F0',
          grey: '#E7E6E2',
          stone: '#D6D4CE',
        },
        graphite: {
          DEFAULT: '#2A2B2E',
          light: '#52545A',
          muted: '#7A7D85',
        },
        charcoal: {
          DEFAULT: '#121316',
          deep: '#0A0B0D',
        },
        silver: {
          metallic: '#B4B7BE',
          bright: '#D8DBE2',
        },
        finster: {
          violet: '#6B5CE7',
          violetMuted: '#5849C4',
          violetSoft: '#9D93F2',
        }
      },
      fontFamily: {
        display: ['"Cinzel"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Montserrat"', 'system-ui', 'sans-serif'],
        mono: ['"Montserrat"', '"Raleway"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        label: '0.2em',
      }
    },
  },
  plugins: [],
}
