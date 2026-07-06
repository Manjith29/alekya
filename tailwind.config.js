/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f2f5fb',
          100: '#e4eaf5',
          200: '#c3d1e6',
          300: '#93aecf',
          400: '#5c81ae',
          500: '#3a5f8f',
          600: '#2b4972',
          700: '#233c5c',
          800: '#1c2f49',
          900: '#111c2e',
          950: '#0a111d',
        },
        lavender: {
          50: '#f6f4fd',
          100: '#ede8fb',
          200: '#dcd3f6',
          300: '#c2b0ed',
          400: '#a686e0',
          500: '#8c62d1',
          600: '#7548b8',
          700: '#603a96',
          800: '#4f3179',
          900: '#412a62',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.05)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.97)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in-up': 'fade-in-up 0.7s ease-out both',
        blob: 'blob 14s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}
