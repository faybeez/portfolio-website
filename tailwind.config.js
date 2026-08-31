/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#F7F3EC", 50: "#FDFCFA", 100: "#F7F3EC", 200: "#F0E9DC", 300: "#E8DFCC" },
        ink: { DEFAULT: "#141310", 800: "#1F1D18", 600: "#3A362E", 400: "#6B655A" },
        amber: { 50: "#FFF8EC", 100: "#FFEDCB", 200: "#FFDA97", 300: "#FFC15C", 400: "#F7A93B", 500: "#E88C1F", 600: "#C56B12", 700: "#9C5210", 800: "#7A4014" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-1": ["clamp(3.5rem, 9vw, 9rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-2": ["clamp(2.5rem, 6vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-3": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
      },
      spacing: { 18: "4.5rem", 22: "5.5rem", 30: "7.5rem" },
      borderRadius: { none: "0px", sm: "2px", DEFAULT: "3px", md: "4px" },
      transitionDuration: { 250: "250ms", 400: "400ms" },
      backgroundImage: {
        "gold-fade": "linear-gradient(135deg, #FFC15C 0%, #E88C1F 55%, #9C5210 100%)",
        "gold-soft": "linear-gradient(180deg, rgba(255,193,92,0.16) 0%, rgba(255,193,92,0) 100%)",
      },
    },
  },
  plugins: [],
};
