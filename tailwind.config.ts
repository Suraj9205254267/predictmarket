import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B0F19",
        primary: "#3B82F6",
        bullish: "#00FFB2",
        bearish: "#FF4D4D"
      },
      boxShadow: {
        glass: "0 8px 32px rgba(59,130,246,.25)"
      }
    }
  },
  plugins: []
};

export default config;
