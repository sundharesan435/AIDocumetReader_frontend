/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F1626",
          light: "#182238",
          lighter: "#232F49",
        },
        paper: {
          DEFAULT: "#FAF7F0",
          dim: "#F0ECE1",
        },
        highlighter: {
          DEFAULT: "#FFD166",
          dark: "#E8B23D",
        },
        pine: {
          DEFAULT: "#1B4B43",
          light: "#2C6F62",
        },
        slate: {
          text: "#64748B",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(15, 22, 38, 0.25)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        popIn: {
          "0%": { transform: "scale(0.9) translateY(8px)", opacity: 0 },
          "100%": { transform: "scale(1) translateY(0)", opacity: 1 },
        },
      },
      animation: {
        sweep: "sweep 1.8s ease-in-out infinite",
        popIn: "popIn 0.22s ease-out",
      },
    },
  },
  plugins: [],
};
