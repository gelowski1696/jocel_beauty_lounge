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
        cream: "#F5F0EB",
        "warm-white": "#FDFBF8",
        gold: {
          DEFAULT: "#C4A265",
          light: "#D4B87A",
        },
        "rose-dust": "#C9A6A0",
        "rose-soft": "#E8D5D1",
        charcoal: "#2C2C2C",
        "dark-brown": "#3D2B1F",
        muted: "#8A7D74",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Cormorant Garamond", "serif"],
        sans: ["Manrope", "sans-serif"],
      },
      letterSpacing: {
        "ultra-wide": "0.25em",
        "mega-wide": "0.4em",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
