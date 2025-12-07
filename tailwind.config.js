/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#F4F6F0',
          100: '#E6EADF',
          200: '#C8D1BB',
          300: '#AAB897',
          400: '#8C9F73',
          500: '#6E864F',
          600: '#586B3F',
          700: '#42502F',
          800: '#2C3620',
          900: '#161B10',
        },
        beige: {
          50: '#FBFBF9',
          100: '#F5F3EF',
          200: '#EAE6DD',
          300: '#DFD9CB',
        },
        bronze: {
          500: '#C08552',
          600: '#A36B3B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

