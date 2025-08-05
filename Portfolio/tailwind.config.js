/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",

    "./src/**/*.{css,js,ts,jsx,tsx}",

    "./node_modules/flowbite/**/*.js",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("flowbite/plugin")],
};
