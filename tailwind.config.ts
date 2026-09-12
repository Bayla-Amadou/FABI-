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
          DEFAULT: "#1B1512",
          900: "#120D0A",
          800: "#1B1512",
          700: "#2A211C",
          600: "#3B302A",
          500: "#4E413A",
          400: "#7A6B62",
          300: "#A69B92",
          200: "#CFC6BD",
          100: "#EDE6DD",
        },
        // Cream — page background, warm off-white
        cream: {
          DEFAULT: "#F5ECDF",
          50: "#FBF6EC",
          100: "#F5ECDF",
          200: "#EEE1CE",
          300: "#E4D2B8",
        },
        // Bronze — the mat gold from the brand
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
        premium: "0 30px 60px -25px rgba(30, 20, 15, 0.25)",
        soft: "0 12px 30px -15px rgba(30, 20, 15, 0.18)",
        card: "0 2px 20px -6px rgba(140, 106, 60, 0.18)",
      },
      backgroundImage: {
        "bronze-gradient":
          "linear-gradient(135deg, #C9A66B 0%, #9C7A3C 55%, #6E5426 100%)",
        "cream-fade":
          "radial-gradient(1200px 700px at 50% -10%, #FBF6EC 0%, #F5ECDF 55%, #EFE2CC 100%)",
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
        drift: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s ease-out both",
        "slow-zoom": "slow-zoom 14s ease-in-out infinite alternate",
        drift: "drift 12s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
