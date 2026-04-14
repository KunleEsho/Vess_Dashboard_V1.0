/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:   '#020818',
        vblue:  '#1b619f',
        copper: '#c88d5e',
      },
      fontFamily: {
        display:   ['Space Grotesk', 'sans-serif'],
        sans:      ['Plus Jakarta Sans', 'sans-serif'],
        'mono-data': ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
