import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfefd",
    theme_color: "#0f4c5c",
    icons: [
      { src: "/images/logos/spotlyn-logo.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/images/logos/spotlyn-logo.png", type: "image/png", sizes: "512x512" },
      {
        src: "/images/logos/spotlyn-logo.png",
        type: "image/png",
        sizes: "512x512",
        purpose: "maskable",
      },
    ],
  };
}
