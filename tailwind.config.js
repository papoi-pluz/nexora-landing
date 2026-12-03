/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pluz: {
          blue: '#3C5A9F',
          electric: '#0555FA',
          yellow: '#FBC140',
          green: '#6CAB5E',
          pink: '#D3135A',
          bg: '#F7F7F7',
          dark: '#222222'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'Calibri', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
