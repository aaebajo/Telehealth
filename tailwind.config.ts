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
        sage: {
          50:  "#f2f7f4",
          100: "#ddeee3",
          200: "#bbddc8",
          300: "#8ec5a5",
          400: "#60a87e",
          500: "#3e8c60",
          600: "#2e704c",
          700: "#265a3e",
          800: "#1f4832",
          900: "#1a3b29",
          950: "#0e2118",
        },
        cream: {
          50:  "#fefdfb",
          100: "#faf7f0",
          200: "#f5ede0",
          300: "#eddece",
          400: "#e0c9b0",
          500: "#cfb08e",
          600: "#b8936e",
          700: "#9a7555",
          800: "#7d5e43",
          900: "#654d37",
        },
        brand: {
          primary:   "#2e704c",   // deep sage
          secondary: "#3e8c60",   // mid sage
          light:     "#8ec5a5",   // light sage
          bg:        "#faf7f0",   // warm cream
          bgDark:    "#f0ebe0",   // slightly deeper cream
          text:      "#1a2e23",   // near-black with green cast
          textMuted: "#4a6654",   // muted sage text
          cta:       "#3bcc7a",   // vivid sage-green CTA (glows)
          ctaHover:  "#2ab366",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-cta":      "0 0 20px rgba(59,204,122,0.5), 0 0 40px rgba(59,204,122,0.2), 0 4px 16px rgba(59,204,122,0.3)",
        "glow-cta-lg":   "0 0 30px rgba(59,204,122,0.6), 0 0 60px rgba(59,204,122,0.25), 0 8px 24px rgba(59,204,122,0.35)",
        "glow-cta-hover":"0 0 40px rgba(59,204,122,0.7), 0 0 80px rgba(59,204,122,0.3), 0 8px 32px rgba(59,204,122,0.4)",
        card:            "0 1px 3px rgba(30,60,40,0.06), 0 4px 16px rgba(30,60,40,0.08)",
        "card-hover":    "0 4px 12px rgba(30,60,40,0.1), 0 16px 40px rgba(30,60,40,0.12)",
      },
      backgroundImage: {
        "gradient-sage":       "linear-gradient(135deg, #1a3b29 0%, #2e704c 60%, #3e8c60 100%)",
        "gradient-sage-light": "linear-gradient(135deg, #2e704c 0%, #3e8c60 50%, #60a87e 100%)",
        "gradient-cream":      "linear-gradient(135deg, #faf7f0 0%, #f0ebe0 100%)",
        "gradient-hero":       "linear-gradient(135deg, #1a3b29 0%, #1f4832 40%, #265a3e 70%, #2e704c 100%)",
      },
      animation: {
        "fade-in":    "fadeIn 0.5s ease-in-out",
        "slide-up":   "slideUp 0.4s ease-out",
        "glow-pulse": "glowPulse 2.5s ease-in-out infinite",
        "float":      "float 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(59,204,122,0.5), 0 0 40px rgba(59,204,122,0.2)" },
          "50%":      { boxShadow: "0 0 35px rgba(59,204,122,0.7), 0 0 70px rgba(59,204,122,0.35)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
