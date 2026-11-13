/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // hover: styles only apply on devices that can really hover, so they
  // can't get stuck after a tap on a phone.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        mono: ['"Overpass Mono"', "ui-monospace", "monospace"],
      },
      lineHeight: {
        auto: "auto",
      },
      colors: {
        ink: "#2A1706",
        // Amber is for large headings, buttons and decoration only.
        accent: "#F7861D",
        // Small coloured text uses this brown so it stays readable.
        accentText: "#592C03",
        sand: "#B9A390",
        sandDark: "#7D6858",
        charcoal: "#14100D",
        paper: "#FFFFFF",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(42, 23, 6, 0.06), 0 14px 32px -14px rgba(42, 23, 6, 0.2)",
      },
      transitionTimingFunction: {
        // Entering, exiting and press feedback.
        signature: "cubic-bezier(0.22, 1, 0.36, 1)",
        // Things that move or turn while staying on screen.
        morph: "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "400ms",
        slow: "700ms",
      },
    },
  },
  plugins: [],
};
