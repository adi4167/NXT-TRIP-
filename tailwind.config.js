/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: { colors: {
    navy: "#101828", surface: "#182236", lime: "#C6F36B",
    teal: "#35C6C8", orange: "#FFAA66", ivory: "#F7F8F3"
  }, fontFamily: { display: ["Space Grotesk","sans-serif"], body: ["Inter","sans-serif"] } } },
  plugins: []
}