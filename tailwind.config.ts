import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#101828", flame: "#148044", cloud: "#f3faf5" }, fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] }, boxShadow: { mega: "0 26px 60px rgba(14,22,38,.12)" } } },
  plugins: []
};
export default config;
