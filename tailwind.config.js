/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0b1320",
          800: "#0f1b2e",
          700: "#13233a",
          600: "#1b2f4a"
        },
        slateblue: {
          900: "#1b2547",
          700: "#2a3a68",
          600: "#33477a",
          500: "#3e5692"
        },
        accent: {
          600: "#d90fd2",
          500: "#e23adb",
          400: "#eb66e4"
        },
        sand: {
          50: "#f8f7f4",
          100: "#efece6",
          200: "#e2dbd1"
        },
        blush: {
          500: "#e76f51"
        }
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        card: "0 18px 40px -28px rgba(15, 27, 46, 0.55)",
        soft: "0 12px 28px -20px rgba(31, 122, 140, 0.55)"
      }
    }
  },
  plugins: []
};
