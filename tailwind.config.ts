import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        steel: "rgb(var(--steel) / <alpha-value>)",
        "steel-2": "rgb(var(--steel-2) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        "paper-dim": "rgb(var(--paper-dim) / <alpha-value>)",
        amber: "rgb(var(--amber) / <alpha-value>)",
        "amber-light": "rgb(var(--amber-light) / <alpha-value>)",
        rust: "rgb(var(--rust) / <alpha-value>)",
        geo: "rgb(var(--geo) / <alpha-value>)",
        "geo-bright": "rgb(var(--geo-bright) / <alpha-value>)",
        "geo-light": "rgb(var(--geo-light) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        "rule-dark": "rgb(var(--rule-dark) / <alpha-value>)",
        slate: "rgb(var(--slate) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        none: "0",
      },
      keyframes: {
        scan: {
          "0%, 100%": { top: "8%" },
          "50%": { top: "88%" },
        },
        screenIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ctaGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgb(var(--amber) / 0.45)" },
          "50%": { boxShadow: "0 0 0 10px rgb(var(--amber) / 0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.85)" },
        },
        pinDrop: {
          "0%": { transform: "translate(-50%, -160%)", opacity: "0" },
          "30%": { opacity: "1" },
          "60%": { transform: "translate(-50%, -100%)" },
          "75%": { transform: "translate(-50%, -110%)" },
          "100%": { transform: "translate(-50%, -100%)", opacity: "1" },
        },
        markIn: {
          "0%": { opacity: "0", transform: "scale(0.6)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        haloOut: {
          "0%": { opacity: "0.6", transform: "scale(0.85)" },
          "100%": { opacity: "0", transform: "scale(1.5)" },
        },
        detIn: {
          "0%": { opacity: "0", transform: "scale(0.94)" },
          "20%": { opacity: "1", transform: "scale(1)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        scan: "scan 2.6s ease-in-out infinite",
        "screen-in": "screenIn 280ms ease-out both",
        "cta-glow": "ctaGlow 2.6s ease-in-out infinite",
        pulse: "pulse 2s ease-in-out infinite",
        "pin-drop": "pinDrop 1.6s ease-out both",
        "mark-in": "markIn 0.5s ease-out both",
        "halo-out": "haloOut 2.4s ease-out infinite",
        "det-in": "detIn 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
