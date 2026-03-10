/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        accent: "#0A0A0A",
        dark: "#0A0A0A",
        muted: "#6B7280",
        surface: "#F4F4F2",
        ink: "#0A0A0A",
        line: "#E0E0E0",
        card: "#FFFFFF",
        night: "#111111",
        panel: "#1A1A1A",
        star: "#C9A84C",
      },
      boxShadow: {
        card: "none",
        soft: "none",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      fontFamily: {
        sans: ["DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "ui-serif", "Georgia", "serif"],
      },
      backgroundImage: {
        "soft-radial":
          "radial-gradient(circle at top left, rgba(10,10,10,0.06), transparent 45%)",
        mesh:
          "radial-gradient(circle at top left, rgba(10,10,10,0.06), transparent 36%), radial-gradient(circle at bottom right, rgba(10,10,10,0.03), transparent 28%)",
      },
    },
  },
  plugins: [],
};
