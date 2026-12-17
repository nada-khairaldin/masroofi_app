import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Masrofi — Personal Expense & Budget Manager",
    short_name: "Masrofi",
    description: "Smart personal and family expense and monthly budget manager built for clarity and trust",
    start_url: "/dashboard",
    display: "standalone",
    orientation: "portrait",
    background_color: "#14263D",
    theme_color: "#16856B",
    dir: "ltr",
    lang: "en",
    scope: "/",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["finance", "productivity", "utilities"],
  };
}
