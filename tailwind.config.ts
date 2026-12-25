import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { brand: "#0B5ED7", accent: "#16A34A", ink: "#10233E" },
      fontFamily: { sans: ["Inter", "Arial", "sans-serif"], display: ["Poppins", "Inter", "Arial", "sans-serif"] },
      boxShadow: { soft: "0 20px 70px rgba(16, 35, 62, .10)" },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
