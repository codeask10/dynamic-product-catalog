import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    "text-blue-600", "bg-blue-50", "border-blue-200", "bg-blue-500",
    "from-blue-600", "to-blue-400", "from-blue-500", "to-blue-300",
    "text-orange-600", "bg-orange-50", "border-orange-200", "bg-orange-500",
    "from-orange-600", "to-orange-400", "from-orange-500", "to-orange-300",
    "text-violet-600", "bg-violet-50", "border-violet-200", "bg-violet-500",
    "from-violet-600", "to-violet-400", "from-violet-500", "to-violet-300",
    "text-emerald-600", "bg-emerald-50", "border-emerald-200", "bg-emerald-500",
    "from-emerald-600", "to-emerald-400", "from-emerald-500", "to-emerald-300",
  ],
  theme: {
    extend: {
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
