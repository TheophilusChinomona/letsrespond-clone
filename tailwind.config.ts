import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // OKLCH palette — earthy, warm, grounded
        // Cream base with olive-green warmth
        cream: "oklch(0.94 0.02 110)",
        "cream-deep": "oklch(0.90 0.03 110)",
        "cream-dark": "oklch(0.85 0.04 110)",

        // Forest greens
        forest: "oklch(0.35 0.06 145)",
        "forest-light": "oklch(0.45 0.07 145)",
        "forest-muted": "oklch(0.50 0.05 145)",

        // Earth browns
        earth: "oklch(0.38 0.04 60)",
        "earth-warm": "oklch(0.45 0.06 55)",
        "earth-light": "oklch(0.55 0.05 55)",

        // Warm olive (replaces dark-gray)
        olive: "oklch(0.42 0.03 110)",
        "olive-light": "oklch(0.52 0.03 110)",

        // Accent: warm amber (replaces orange)
        amber: "oklch(0.65 0.14 70)",
        "amber-deep": "oklch(0.55 0.13 65)",

        // Accent: muted teal
        teal: "oklch(0.55 0.08 185)",
        "teal-muted": "oklch(0.50 0.06 185)",

        // Neutral scale tinted toward olive
        neutral: {
          50: "oklch(0.97 0.005 110)",
          100: "oklch(0.93 0.01 110)",
          200: "oklch(0.87 0.015 110)",
          300: "oklch(0.78 0.02 110)",
          400: "oklch(0.65 0.02 110)",
          500: "oklch(0.55 0.02 110)",
          600: "oklch(0.45 0.02 110)",
          700: "oklch(0.38 0.02 110)",
          800: "oklch(0.30 0.02 110)",
          900: "oklch(0.22 0.015 110)",
        },
      },
      fontFamily: {
        serif: ["Source Serif 4", "Georgia", "serif"],
        sans: ["Source Sans 3", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Modular scale ~1.25
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.7" }],
        lg: ["1.125rem", { lineHeight: "1.7" }],
        xl: ["1.25rem", { lineHeight: "1.5" }],
        "2xl": ["1.5rem", { lineHeight: "1.4" }],
        "3xl": ["clamp(1.75rem, 2vw + 1rem, 2.25rem)", { lineHeight: "1.3" }],
        "4xl": ["clamp(2rem, 3vw + 1rem, 3rem)", { lineHeight: "1.2" }],
        "5xl": ["clamp(2.5rem, 4vw + 1rem, 4rem)", { lineHeight: "1.1" }],
      },
      spacing: {
        // 4pt scale
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "6": "24px",
        "8": "32px",
        "12": "48px",
        "16": "64px",
        "24": "96px",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
