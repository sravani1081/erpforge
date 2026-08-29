import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        erp: {
          emerald: "#10b981",
          teal: "#14b8a6",
          cyan: "#06b6d4",
          blue: "#3b82f6",
          purple: "#8b5cf6",
          amber: "#f59e0b",
          rose: "#f43f5e",
          slate: {
            950: "#0b0f19",
            900: "#0f172a",
            850: "#151e32",
            800: "#1e293b",
            700: "#334155",
            600: "#475569",
          }
        }
      },
    },
  },
  plugins: [],
};
export default config;
