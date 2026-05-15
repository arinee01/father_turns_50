/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      colors: {
        cream: '#fff9f2',
        blush: '#f7dfd8',
        rose: '#d98f8f',
        sage: '#b9cbb3',
        ink: '#574744',
        honey: '#e9c46a',
      },
      boxShadow: {
        photo: '0 22px 50px rgba(111, 75, 66, 0.18)',
        soft: '0 18px 45px rgba(92, 64, 58, 0.13)',
      },
    },
  },
  plugins: [],
};
