/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEF1F6",
        "paper-line": "#D7DEE9",
        ink: "#1B2430",
        "ink-soft": "#4A5468",
        signal: "#E8963C",
        "signal-soft": "#F4C892",
        data: "#2F9E96",
        "data-soft": "#BCE6E1",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(#D7DEE9 1px, transparent 1px), linear-gradient(90deg, #D7DEE9 1px, transparent 1px)",
        "grid-dark": "linear-gradient(rgba(238,241,246,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(238,241,246,0.07) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
}

