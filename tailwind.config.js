/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f1fd',
          100: '#e9e5fc',
          200: '#d6cefa',
          300: '#b9abf5',
          400: '#9b81f0',
          500: '#7f62ef', 
          600: '#6b4de0',
          700: '#5a3dc4',
          800: '#4a33a0',
          900: '#3e2f80',
          950: '#261b4d',
        },
        gray: {
          950: '#030712',
          900: '#111827',
          // Texto secundario. El de Tailwind (#6b7280) daba 4,16:1 sobre el
          // fondo de la app y 3,67:1 sobre las tarjetas: por debajo del 4,5:1
          // que pide WCAG AA. Este da 5,87:1 y 5,17:1 (auditoría UX 06/10/2026).
          500: '#838b99',
          800: '#1f2937',
          700: '#374151',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}