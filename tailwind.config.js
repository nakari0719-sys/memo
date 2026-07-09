/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        notion: {
          primary: "#5645d4",
          primaryPressed: "#4534b3",
          navy: "#0a1530",
          navyDeep: "#070f24",
          canvas: "#ffffff",
          surface: "#f6f5f4",
          surfaceSoft: "#fafaf9",
          hairline: "#e5e3df",
          hairlineStrong: "#c8c4be",
          ink: "#1a1a1a",
          charcoal: "#37352f",
          slate: "#5d5b54",
          steel: "#787671",
          stone: "#a4a097",
          peach: "#ffe8d4",
          rose: "#fde0ec",
          mint: "#d9f3e1",
          lavender: "#e6e0f5",
          sky: "#dcecfa",
          yellow: "#fef7d6",
          yellowBold: "#f9e79f",
          orange: "#dd5b00",
          green: "#1aae39",
          purpleDeep: "#391c57",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        workspace: "rgba(15, 15, 15, 0.16) 0px 24px 48px -12px",
      },
    },
  },
  plugins: [],
};
