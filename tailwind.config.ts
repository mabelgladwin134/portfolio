import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102B38",
        teal: "#167D79",
        paper: "#F7F8F5"
      }
    }
  },
  plugins: []
};

export default config;
