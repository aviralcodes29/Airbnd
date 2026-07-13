/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF3B5C',
          dark: '#E31C5F',
          light: '#FF7A93',
        },
        ink: {
          DEFAULT: '#222222',
          soft: '#484848',
          faint: '#717171',
        },
        surface: {
          DEFAULT: '#ffffff',
          alt: '#F7F7F7',
        },
        night: {
          bg: '#0F1115',
          card: '#181B22',
          border: '#262A33',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 16px rgba(0,0,0,0.12)',
        pop: '0 2px 8px rgba(0,0,0,0.18)',
      },
      keyframes: {
        heartPop: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.35)' },
          '60%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        heartPop: 'heartPop 0.35s ease',
        slideIn: 'slideIn 0.3s ease-out',
        fadeUp: 'fadeUp 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}
