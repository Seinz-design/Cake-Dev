/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      boxShadow: {
        'kue-mantap': '1px -1px 24px 0px rgba(0,0,0,0.4)',
      },
      fontFamily: {
        'Cascadia': ["Cascadia Mono", 'sans-serif'],
        'saira': ["Saira", 'sans-serif'],
        'knewave': ["Knewave", 'system-ui'],
      },
    },
  },
  plugins: [],
}