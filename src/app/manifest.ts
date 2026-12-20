import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/data/catalog";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — 3D Construction & Trade Calculators`,
    short_name: SITE_NAME,
    description:
      "Interactive 3D stair stringer, roof pitch, rafter, shingle, NEC voltage drop, and conduit fill calculators.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
