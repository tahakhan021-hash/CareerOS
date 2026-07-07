import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        panel: "#111827",
        panel2: "#172033",
        border: "#25304A",
        text: "#E5E7EB",
        muted: "#94A3B8",
        accent: "#7C3AED"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};
export default config;
