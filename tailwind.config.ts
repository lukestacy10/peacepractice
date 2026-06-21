import type { Config } from "tailwindcss";

/**
 * Warm Editorial Calm — single source of truth for color, type, motion.
 * Pages compose these tokens; they must not invent bespoke hues or easings.
 */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F5F1E8",
          deep: "#ECE5D6",
          edge: "#E0D8C6",
        },
        ink: {
          DEFAULT: "#1F2421",
          soft: "#4A524C",
          faint: "#8A8F87",
        },
        clay: {
          DEFAULT: "#C56B4A",
          deep: "#A8542F",
        },
        // Per-intention hues — muted, earthy, never neon.
        intent: {
          peace: "#6E8B7B",
          nonviolence: "#7C7FA3",
          forgiveness: "#C08A57",
          compassion: "#C56B4A",
          love: "#B05766",
          unity: "#5E7C8B",
          service: "#8A8A5C",
        },
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3rem, 8vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        display: ["clamp(2.25rem, 5vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        prose: "62ch",
        page: "1180px",
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
