/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5EFE4",
        ink: "#1A1A1A",
        muted: "#6B6359",
        accent: "#C15F3C",
        subtle: "#E8DFD0",
      },
    },
  },
  plugins: [],
};
