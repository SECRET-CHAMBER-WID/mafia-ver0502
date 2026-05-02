/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "sans-serif",
        ],
      },
      animation: {
        blink: "blink 1s steps(2) infinite",
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
        glitch: "glitch 0.3s ease-in-out",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        "danger-glow": "danger-glow 2s ease-in-out infinite",
        "timer-pulse": "timer-pulse 1s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
        fadeUp: {
          from: { opacity: 0, transform: "translateY(12px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        scaleIn: {
          from: { opacity: 0, transform: "scale(0.92)" },
          to: { opacity: 1, transform: "scale(1)" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)", filter: "hue-rotate(0deg)" },
          "10%": { transform: "translate(-1px, 1px)", filter: "hue-rotate(20deg)" },
          "20%": { transform: "translate(1px, -1px)" },
          "30%": { transform: "translate(-1px, -1px)", filter: "hue-rotate(-20deg)" },
          "40%": { transform: "translate(1px, 1px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0,255,200,0.4)" },
          "50%": { boxShadow: "0 0 30px 4px rgba(0,255,200,0.15)" },
        },
        "danger-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,40,85,0.4)" },
          "50%": { boxShadow: "0 0 30px 4px rgba(255,40,85,0.2)" },
        },
        "timer-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
    },
  },
  // CRITICAL: many class names are constructed dynamically from role definitions.
  // We safelist all role-team color shades to prevent purge from removing them.
  safelist: [
    {
      pattern:
        /^(bg|text|border|from|to|via|hover:bg|hover:text|hover:border|hover:from)-(rose|cyan|amber|blue|emerald|purple|red|green)-(50|100|200|300|400|500|600|700|800|900|950)\/?(\d+)?$/,
    },
    {
      pattern:
        /^(bg|text|border)-(rose|cyan|amber|blue|emerald|purple|red|green)-(400|500)\/(5|10|15|20|30|40|50|60|70)$/,
    },
  ],
  plugins: [],
};
