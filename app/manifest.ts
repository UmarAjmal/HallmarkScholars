import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Hallmark",
    description: content.en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d4ed8",
    lang: "en",
    icons: [
      {
        src: site.logoSrc,
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}