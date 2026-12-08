import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "A23 Labs",
    short_name: "A23",
    description:
      "Estudio independiente: productos digitales, apps web, automatización y rescate de sistemas.",
    start_url: "/es",
    display: "standalone",
    background_color: "#151515",
    theme_color: "#151515",
    lang: "es-MX",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
