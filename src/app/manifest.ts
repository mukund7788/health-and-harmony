import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Health & Harmony (HnH) & Progno",
    short_name: "HnH + Progno",
    description:
      "Doctor-led clinical nutrition programs, daily audits, and Progno custom meal delivery.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFCFA",
    theme_color: "#0F2E22",
    icons: [
      {
        src: "/icon",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
