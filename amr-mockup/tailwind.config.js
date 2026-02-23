/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        amr: {
          900: '#0a0a0c',
          800: '#141417',
          700: '#1f1f24',
          600: '#2d2d35',
          gold: '#c5a059',
          crimson: '#a83232',
          emerald: '#32a873',
        }
      },
      fontFamily: {
        serif: ['Lora', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
