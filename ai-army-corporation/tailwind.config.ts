import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#080B12", panel: "#101621", line: "#202A39", gold: "#D8B56D" }, boxShadow: { glow: "0 0 40px rgba(216,181,109,.12)" } } },
  plugins: []
};
export default config;