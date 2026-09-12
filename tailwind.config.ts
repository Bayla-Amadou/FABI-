import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ink — deep near-black used on titles / body
        ink: {
          DEFAULT: "#141112",
          900: "#0B0808",
          800: "#141112",
          700: "#221D1A",
          600: "#3A322D",
          500: "#5A504A",
          400: "#8A807A",
          300: "#B5ADA6",
          200: "#D8D2CC",
          100: "#EEEAE5",
        },
        // Paper — the main background, pure white with a whisper of warmth
        paper: {
          DEFAULT: "#FFFFFF",
          50: "#FFFFFF",
          100: "#FAFAF8",
          200: "#F3F2EE",
          300: "#E8E6E0",
        },
        // Bronze — mat gold from the brand
        bronze: {
          DEFAULT: "#9C7A3C",
          light: "#C9A66B",
          soft: "#B0894A",
          dark: "#6E5426",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      boxShadow: {
        premium: "0 30px 60px -25px rgba(20, 15, 12, 0.18)",
        soft: "0 12px 30px -15px rgba(20, 15, 12, 0.10)",
        card: "0 4px 20px -8px rgba(20, 15, 12, 0.08)",
      },
      backgroundImage: {
        "bronze-gradient":
          "linear-gradient(135deg, #C9A66B 0%, #9C7A3C 55%, #6E5426 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1.15)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
        "slow-zoom": "slow-zoom 14s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
