import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0B1B33", soft: "#3A4860" },
        paper: { DEFAULT: "#F5F3EE", 2: "#EBE7DE" },
        foam: "#DCE9F7",
        blue: { DEFAULT: "#1D5FD6", deep: "#123E91", light: "#7DB0FF" },
        chrome: "#C9D1DA",
        grime: "#7A6448",
        ok: "#1F8A5B",
        err: "#C2412D",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "14px" },
      boxShadow: {
        card: "0 10px 30px -12px rgb(11 27 51 / .25)",
      },
      transitionTimingFunction: {
        swipe: "cubic-bezier(0.65, 0, 0.35, 1)",
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: { marquee: "marquee 40s linear infinite" },
    },
  },
  plugins: [],
};

export default config;
