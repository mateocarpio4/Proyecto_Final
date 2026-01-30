/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{html,js}"
  ],
  safelist: [
    'border-red-500',
    'border-green-500',
    'border-slate-700',
    'hidden'
  ],
  plugins: [
    require('flowbite/plugin')
  ],
}
