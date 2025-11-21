/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,html}"
  ],
  theme: {
    // adds the classic color scales so bg-red-500, text-blue-600 etc work
    colors: require("tailwindcss/colors"),
    extend: {}
  },
  plugins: [],
}
