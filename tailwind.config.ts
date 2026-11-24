import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas, #F4F1EA)",
        surface: {
          DEFAULT: "var(--color-surface, #FBFAF7)",
          hover: "var(--color-surface-hover, #F2EFE8)",
          sunken: "var(--color-surface-sunken, #EDE8DF)",
        },
        ink: {
          DEFAULT: "var(--color-ink, #292B27)",
          secondary: "var(--color-ink-secondary, #52544F)",
        },
        muted: "var(--color-muted, #74756E)",
        subtle: "var(--color-subtle, #989991)",
        line: {
          DEFAULT: "var(--color-line, #D9D5CB)",
          subtle: "var(--color-line-subtle, #EAE6DE)",
          strong: "var(--color-line-strong, #8A8B83)",
        },
        sand: {
          DEFAULT: "var(--color-sand, #D7C6AE)",
          light: "var(--color-sand-light, #EFE8DD)",
        },
        walnut: {
          DEFAULT: "var(--color-walnut, #80674F)",
          dark: "var(--color-walnut-dark, #624E3B)",
        },
        sage: {
          DEFAULT: "var(--color-sage, #879080)",
          light: "var(--color-sage-light, #E7EAE5)",
        },
        deep: {
          DEFAULT: "var(--color-deep, #242722)",
          hover: "var(--color-deep-hover, #191B17)",
        },
        error: {
          DEFAULT: "var(--color-error, #9E3B3B)",
          bg: "var(--color-error-bg, #FBF2F0)",
        },
        success: {
          DEFAULT: "var(--color-success, #3E6B48)",
          bg: "var(--color-success-bg, #F1F6F2)",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant, 'Cormorant Garamond')", "Garamond", "Georgia", "serif"],
        sans: ["var(--font-jakarta, 'Plus Jakarta Sans')", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono, 'Space Mono')", "SF Mono", "monospace"],
      },
      maxWidth: {
        "8xl": "1320px",
      },
      borderRadius: {
        xs: "2px",
        sm: "4px",
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(41, 43, 39, 0.04), 0 4px 12px rgba(41, 43, 39, 0.03)",
        card: "0 4px 20px -2px rgba(41, 43, 39, 0.05)",
        elevated: "0 12px 36px -6px rgba(41, 43, 39, 0.08)",
        dock: "0 10px 30px -4px rgba(36, 39, 34, 0.16)",
      },
      letterSpacing: {
        widest: "0.18em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
