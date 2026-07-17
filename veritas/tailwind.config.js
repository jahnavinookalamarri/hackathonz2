/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#101828",
          50: "#F4F5F7",
          100: "#E4E6EB",
          400: "#5A6478",
          700: "#232B3D",
          900: "#101828",
        },
        paper: "#F7F5F0",
        amber: {
          DEFAULT: "#F5A623",
          100: "#FCEBCB",
          600: "#C97F0E",
        },
        verified: {
          DEFAULT: "#0F766E",
          100: "#DAF0EC",
        },
        alert: {
          DEFAULT: "#DC2626",
          100: "#FBE0DF",
        },
        slate: {
          DEFAULT: "#64748B",
        },
      },
      fontFamily: {
        display: ["'Source Serif 4'", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
        telugu: ["'Noto Sans Telugu'", "Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.08)",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        ticker: "ticker 32s linear infinite",
      },
    },
  },
  plugins: [],
};
