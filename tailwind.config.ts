import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F4F0",
        cream: "#FDFCF9",
        ink: "#1A1A1A",
        muted: "#777771",
        line: "#E5E3DC",
      },
    },
  },
  plugins: [],
};

export default config;
