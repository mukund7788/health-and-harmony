import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pine: {
          DEFAULT: "#0F2E22",
          deep: "#091F16",
          moss: "#2C5E4A",
        },
        mist: "#EEF2EF",
        alabaster: "#FCFCFA",
        amber: {
          clinical: "#B86B11",
          hover: "#9A580C",
          tint: "#FDF6EC",
        },
        ink: "#171C1A",
        muted: "#52605A",
        hairline: "#DCE3DE",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
