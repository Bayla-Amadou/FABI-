import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: "#0B1E3F",
          50: "#F2F5FA",
          100: "#DDE4F0",
          200: "#B3C2DC",
          300: "#7F94BC",
          400: "#4A649A",
          500: "#2C4577",
          600: "#1B3160",
          700: "#122549",
          800: "#0B1E3F",
          900: "#07152E",
        },
        sand: {
          DEFAULT: "#F4EFE6",
          50: "#FBF9F5",
          100: "#F4EFE6",
          200: "#E8DFCD",
          300: "#D6C7A9",
          400: "#BEA981",
          500: "#A78B5E",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E7C765",
          dark: "#8E7218",
        },
        ivory: "#FBF9F5",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 30px 60px -20px rgba(11, 30, 63, 0.25)",
        soft: "0 10px 30px -12px rgba(11, 30, 63, 0.18)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gold-gradient":
          "linear-gradient(135deg, #E7C765 0%, #C9A227 50%, #8E7218 100%)",
        "night-gradient":
          "linear-gradient(180deg, rgba(11,30,63,0.85) 0%, rgba(11,30,63,0.35) 55%, rgba(11,30,63,0.8) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slow-zoom": {
          "0%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
        "fade-in": "fade-in 1.2s ease-out both",
        "slow-zoom": "slow-zoom 12s ease-in-out infinite alternate",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
