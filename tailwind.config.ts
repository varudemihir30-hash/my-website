import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Instrument Sans", "sans-serif"],
      },
      colors: {
        primary: "#0a0a0a",
        secondary: "#111111",
        accent: "#c9a96e",
        "accent-blue": "#4d65ff",
        muted: "#888888",
        border: "#222222",
        "text-primary": "#f5f5f0",
        "text-secondary": "#aaaaaa",
      },
      fontSize: {
        "fluid-sm": "clamp(0.875rem, 0.8rem + 0.3vw, 1rem)",
        "fluid-base": "clamp(1rem, 0.9rem + 0.4vw, 1.125rem)",
        "fluid-lg": "clamp(1.125rem, 1rem + 0.5vw, 1.375rem)",
        "fluid-xl": "clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)",
        "fluid-2xl": "clamp(1.75rem, 1.5rem + 1.2vw, 2.5rem)",
        "fluid-3xl": "clamp(2.5rem, 2rem + 2.5vw, 4rem)",
        "fluid-4xl": "clamp(3.5rem, 3rem + 3vw, 6rem)",
        "fluid-5xl": "clamp(4.5rem, 4rem + 4vw, 8rem)",
      },
      spacing: {
        "section": "clamp(4rem, 6vw, 8rem)",
        "section-sm": "clamp(2rem, 4vw, 5rem)",
      },
      screens: {
        "mobile": "480px",
        "tablet": "768px",
        "desktop": "992px",
        "wide": "1280px",
        "ultra": "1440px",
      },
      transitionTimingFunction: {
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce-soft": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
