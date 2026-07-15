/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'azul-electrico': '#00D4FF',
        'azul-oscuro': '#0A1628',
        'azul-neon': '#00FFEA',
        'azul-medio': '#1E3A5F',
        'amarillo-buca': '#FFD700',
        'verde-buca': '#00FF00',
        'rosa-suave': '#FF69B4',
      },
      fontFamily: {
        'marker': ['Permanent Marker', 'cursive'],
        'pacifico': ['Pacifico', 'cursive'],
        'dancing': ['Dancing Script', 'cursive'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 2s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'spin-slow': 'spin 2s linear infinite',
        'pulse-slow': 'pulse 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          'from': { textShadow: '0 0 10px #00FFEA, 0 0 20px #00D4FF' },
          'to': { textShadow: '0 0 20px #00FFEA, 0 0 40px #00D4FF, 0 0 60px rgba(0, 212, 255, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateY(-30px) rotate(10deg)', opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
