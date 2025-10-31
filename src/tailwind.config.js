/** @type {import('tailwindcss').Config} */
export default {
  // САМОЕ ВАЖНОЕ: Сканирование всех файлов в папке src
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}