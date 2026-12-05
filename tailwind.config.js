/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
    "./*.js",
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#040E0D',
          900: '#061D1C',
          850: '#0B2927',
          800: '#0E3632',
          700: '#10483B',
          600: '#156B58',
          500: '#159875',
          400: '#2EC299',
          300: '#64CBA5',
          200: '#8EE0C2',
          100: '#B5F0D7',
          50: '#E6F9F1',
        },
        satellite: {
          cyan: '#38BDF8',
          amber: '#F59E0B',
          glow: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px -3px rgba(21, 152, 117, 0.25)',
        'glow': '0 0 25px -2px rgba(21, 152, 117, 0.35)',
        'glow-lg': '0 0 40px -2px rgba(100, 203, 165, 0.4)',
        'inner-glow': 'inset 0 1px 1px 0 rgba(181, 240, 215, 0.15)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'orbit': 'orbit 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' }
        }
      }
    },
  },
  plugins: [],
}
