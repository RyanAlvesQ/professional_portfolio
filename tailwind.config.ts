import type { Config } from "tailwindcss";

/**
 * Design system tokens.
 *
 * Visual direction — deep navy committed dark theme adopted from The Media
 * Buyer Club brand: background #070B13, cyan #27E1F8 as the primary accent/CTA,
 * orange #F5A032 as a secondary highlight, near-white text and a slate-blue
 * muted. A soft animated aurora (see AnimatedBackground) sits behind the
 * content, echoing the TMBC hero. Deliberately NOT the two "AI defaults"
 * (cream + serif + terracotta, or near-black + acid-green).
 *
 * Colours are declared as space-separated RGB channels in globals.css so the
 * `/<alpha-value>` opacity modifiers work (e.g. `bg-primary/90`).
 *
 * Typography — two roles, both self-hosted via next/font (zero CLS):
 *   • Display: Space Grotesk — a geometric grotesque with technical
 *     personality (distinctive a/g, tight terminals); used for the name and
 *     section titles. Reads "engineer", avoids the editorial-serif cliché.
 *   • Body: IBM Plex Sans — a humanist grotesque with quiet engineered
 *     character and excellent screen legibility; a deliberate step away from
 *     the ubiquitous Inter default.
 */
const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-background) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        "primary-foreground": "rgb(var(--color-primary-foreground) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
      },
      fontFamily: {
        // `sans` is the default body face; `display` is opt-in for headings.
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      // Explicit, intentional type scale. Large display sizes get tighter
      // leading and negative tracking so the hero name holds together.
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.6" }],
        lg: ["1.125rem", { lineHeight: "1.6" }],
        xl: ["1.25rem", { lineHeight: "1.5" }],
        "2xl": ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "3xl": ["1.875rem", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        "4xl": ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "6xl": ["3.75rem", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "7xl": ["4.5rem", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "8xl": ["6rem", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
      },
      maxWidth: {
        content: "72rem", // matches max-w-6xl container used across sections
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "spin-slow": "spin-slow 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
