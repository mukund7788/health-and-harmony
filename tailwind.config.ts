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
          moss: "#24503E",
        },
        mist: "#EEF2EF",
        alabaster: "#FCFCFA",
        amber: {
          clinical: "#945206",
          hover: "#7A4204",
          bright: "#F5B762",
          tint: "#FDF6EC",
        },
        ink: "#171C1A",
        muted: "#43504A",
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
