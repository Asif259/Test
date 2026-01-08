import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["var(--font-nunito)", "sans-serif"],
        sans: ["var(--font-nunito)", "sans-serif"],
      },
      maxWidth: {
        "8xl": "1600px",
      },
      colors: {
        blue: {
          50: "#eff4ff",
          100: "#dbe6fe",
          200: "#bed4ff",
          300: "#92bafe",
          400: "#5e95fc",
          500: "#356bf8",
          600: "#234ded",
          700: "#1b39da",
          800: "#1c30b1",
          900: "#1d2e8b",
          950: "#161f55",
        },
        // Semantic color system
        fg: {
          primary: "#000000",
          secondary: "#515863",
          error: "#EF4444",
          purple: "#4900F4",
          green: "#098736",
        },
        bg: {
          base: "#EDEDED",
          elevated: "#FFFFFF",
          overlay: "#000036",
          orange: "#F84F39",
          purple: "#6C39F8",
          green: "#DDF3CF",
        },
        border: {
          subtle: "#000036",
          strong: "#000036",
          green: "#098736",
        },
        brand: {
          base: "#FF6C40",
          strong: "#DE4926",
        },
        highlight: {
          pink: "#F4D2FB",
          blue: "#DAE6FE",
        },
        // Legacy colors for backward compatibility
        primary: {
          dark: "#5AA0E6", // medium blue
          DEFAULT: "#5AA0E6", // medium blue
          light: "#5ABEFA", // light blue
          extraLight: "#dbe6fe", // blue-100
        },
        neutral: {
          dark: "#000000", // fg-primary
          medium: "#515863", // fg-secondary
          light: "#7C7C7C",
          background: "#EDEDED", // bg-base
          surface: "#FFFFFF", // bg-elevated
        },
        accent: {
          success: "#098736", // fg-green
          warning: "#FF6C40", // brand-base
          error: "#EF4444", // fg-error
          info: "#356bf8", // blue-500
        },
      },
    },
  },
  plugins: [animate],
};
