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
        background: "hsl(240, 10%, 4%)",
        surface: "hsl(240, 10%, 8%)",
        primary: "hsl(43, 96%, 50%)",
        accent: "hsl(43, 96%, 60%)",
        textPrimary: "hsl(0, 0%, 98%)",
        textSecondary: "hsl(0, 0%, 70%)",
        success: "hsl(120, 70%, 40%)",
        error: "hsl(0, 70%, 50%)",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "32px",
        "2xl": "48px",
      },
      boxShadow: {
        card: "0 8px 24px hsla(43, 96%, 50%, 0.12)",
        button: "0 2px 8px hsla(43, 96%, 50%, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
