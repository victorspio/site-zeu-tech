/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./admin.html",
    "./privacidade.html",
    "./termos.html",
    "./cookies.html",
    "./assets/js/cookie-consent.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        zeu: {
          dark: '#030a18',
          navy: '#071630',
          card: '#0a1d3d',
          cyan: '#00d2ff',
          blue: '#0088ff',
        }
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 210, 255, 0.35)',
        'neon-strong': '0 0 30px rgba(0, 210, 255, 0.55)',
      }
    }
  },
  plugins: [],
};
