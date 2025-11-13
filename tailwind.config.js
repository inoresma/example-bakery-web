/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#D4A574',
          DEFAULT: '#C9A961',
          dark: '#B89A50',
        },
        secondary: {
          light: '#8B6F47',
          DEFAULT: '#6B5B47',
          dark: '#5A4A3A',
        },
        cream: {
          light: '#FAF8F3',
          DEFAULT: '#F5E6D3',
          dark: '#E8D4B8',
        },
        text: {
          light: '#3D3D3D',
          DEFAULT: '#2C2C2C',
          dark: '#1A1A1A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

