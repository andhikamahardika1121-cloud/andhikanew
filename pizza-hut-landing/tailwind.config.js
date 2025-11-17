module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'pizza-red': '#E31837',
        'pizza-gold': '#FDB913',
        'pizza-cream': '#FFF8E7',
        'pizza-dark': '#1A1A1A',
        'pizza-brown': '#8B4513',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
