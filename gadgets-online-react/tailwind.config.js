/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5E5B54',
        secondary: '#9B9993',
        accent: '#F6855E',
        'accent-hover': '#F46739',
      },
      fontFamily: {
        sans: ['Verdana', 'sans-serif'],
        serif: ['Constantia', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
