import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          DEFAULT: "#0a0a0a",
          foreground: "#ffffff",
        },
        kpi: {
          blue: "#e8f0fe",
          blueIcon: "#3b82f6",
          yellow: "#fef3e8",
          yellowIcon: "#f59e0b",
          red: "#fee8e8",
          redIcon: "#ef4444",
        },
      },
    },
  },
  plugins: [],
};
export default config;
