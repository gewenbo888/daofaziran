import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50:  "#f6f1e6",
          100: "#ece5d2",
          200: "#d8cdb2",
          300: "#bcae8c",
          400: "#8d8169",
          500: "#5d5644",
          600: "#3d382c",
          700: "#2a261d",
          800: "#1a1812",
          900: "#0e0d0a",
          950: "#08070a",
        },
        cinnabar: {
          400: "#e26a51",
          500: "#c83b2a",
          600: "#9d2818",
          700: "#7a1b10",
        },
        jade: { 500: "#6f9c83" },
        cobalt: { 500: "#3a4b78" },
        gold: { 500: "#c9a35a" },
        void: { 500: "#1a1428" },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Spectral"', '"EB Garamond"', 'Georgia', 'serif'],
        zh: ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};
export default config;
