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
        'kiwi-maru': ['Kiwi Maru', 'serif'],
        'sarpanch': ['Sarpanch', 'sans-serif'],
        'charm': ['Charm', 'cursive'],
        'montecarlo': ['MonteCarlo', 'cursive'],
        'rouge-script': ['Rouge Script', 'cursive'],
        'carattere': ['Carattere', 'cursive']
      },
      colors: {
        'accent-gold': '#344c3d',
        'accent-gold-dark': '#032E15',
        'text-main': '#2A3B35',
        'text-muted': '#597368'
      }
    },
  },
  plugins: [],
}
