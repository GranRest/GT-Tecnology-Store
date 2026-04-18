/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          700: "#1E3A8A",
          500: "#3B82F6",
          300: "#93C5FD",
        },
        accent: {
          whatsapp: "#25D366",
        },
        surface: {
          950: "#07111F",
          900: "#0B1325",
          800: "#111C34",
        },
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(148, 163, 184, 0.08), 0 24px 80px rgba(30, 58, 138, 0.25)",
        card: "0 22px 40px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        "grid-dark":
          "linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(59, 130, 246, 0.18)" },
          "50%": { boxShadow: "0 0 0 14px rgba(59, 130, 246, 0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        pulseSoft: "pulseSoft 2.8s infinite",
      },
    },
  },
  plugins: [],
};
