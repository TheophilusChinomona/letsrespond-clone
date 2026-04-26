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
        paper: "oklch(0.995 0.003 95)",
        cream: "oklch(0.97 0.012 95)",
        "cream-deep": "oklch(0.94 0.014 95)",

        forest: "oklch(0.34 0.09 150)",
        "forest-deep": "oklch(0.24 0.08 150)",
        "forest-light": "oklch(0.52 0.10 150)",
        "forest-soft": "oklch(0.92 0.03 150)",

        teal: "oklch(0.48 0.06 195)",
        "teal-deep": "oklch(0.36 0.06 200)",

        gold: "oklch(0.78 0.13 80)",
        "gold-deep": "oklch(0.64 0.14 75)",
        "gold-soft": "oklch(0.95 0.05 85)",

        earth: "oklch(0.50 0.07 55)",
        "earth-deep": "oklch(0.38 0.07 50)",

        ink: "oklch(0.18 0.018 240)",
        muted: "oklch(0.46 0.015 240)",
        line: "oklch(0.88 0.012 110)",

        neutral: {
          50: "oklch(0.98 0.005 240)",
          100: "oklch(0.95 0.007 240)",
          200: "oklch(0.90 0.010 240)",
          300: "oklch(0.80 0.012 240)",
          400: "oklch(0.65 0.013 240)",
          500: "oklch(0.52 0.014 240)",
          600: "oklch(0.42 0.015 240)",
          700: "oklch(0.32 0.017 240)",
          800: "oklch(0.22 0.018 240)",
          900: "oklch(0.14 0.020 240)",
        },
      },
      fontFamily: {
        serif: ["Source Serif 4", "Georgia", "serif"],
        sans: ["Source Sans 3", "system-ui", "sans-serif"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.7" }],
        lg: ["1.125rem", { lineHeight: "1.7" }],
        xl: ["1.25rem", { lineHeight: "1.5" }],
        "2xl": ["1.5rem", { lineHeight: "1.4" }],
        "3xl": ["clamp(1.75rem, 2vw + 1rem, 2.25rem)", { lineHeight: "1.25" }],
        "4xl": ["clamp(2rem, 3vw + 1rem, 3rem)", { lineHeight: "1.2" }],
        "5xl": ["clamp(2.5rem, 4vw + 1rem, 3.75rem)", { lineHeight: "1.1" }],
      },
      spacing: {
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
