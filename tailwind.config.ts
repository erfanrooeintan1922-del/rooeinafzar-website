import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#050505",
        surface: "#0b0d12",
        panel: "#0f1218",
        line: "rgba(255,255,255,0.08)",
        electric: "#3b82ff",
        violet: "#8b5cf6",
        cyan: "#22d3ee",
        ink: "#f5f6fa",
        mute: "#9aa1b2",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grad-1": "linear-gradient(135deg, #3b82ff 0%, #8b5cf6 50%, #22d3ee 100%)",
        "grad-radial": "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25), transparent 60%)",
        "noise": "url('/assets/noise.png')",
      },
      boxShadow: {
        glow: "0 0 60px -10px rgba(139,92,246,0.45)",
        "glow-blue": "0 0 60px -10px rgba(59,130,255,0.45)",
        card: "0 10px 40px -12px rgba(0,0,0,0.6)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
