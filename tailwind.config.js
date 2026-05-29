/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'raleway': ['Raleway', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'pinyon': ['Pinyon Script', 'cursive'],
        'mea': ['Mea Culpa', 'cursive'],
        'imperial': ['Imperial Script', 'cursive'],
        'parisienne': ['Parisienne', 'cursive'],
        'tangerine': ['Tangerine', 'cursive'],
        'cinzel': ['Cinzel', 'serif'],
        'italic': ['Italianno', 'cursive'],
        'monsieur': ['Monsieur La Doulaise', 'cursive'],
        'heading': ['Playfair Display', 'serif'],
        'playfair': ['Playfair Display', 'serif'],
        'accent': ['Great Vibes', 'cursive'],
        'lobster': ['Lobster', 'cursive'],
        'sniglet': ['Sniglet', 'sans-serif'],
        'sarpanch': ['Sarpanch', 'sans-serif'],
        'charm': ['Charm', 'cursive'],
        'montecarlo': ['Monte Carlo', 'cursive']
      },
      colors: {
        'accent-gold': '#F28C81',
        'accent-gold-dark': '#D96C61',
        'text-main': '#2A3B35',
        'text-muted': '#597368'
      }
    },
  },
  plugins: [],
}
