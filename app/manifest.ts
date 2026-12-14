import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akash Das — Full-stack Web Developer",
    short_name: "Akash Das",
    description:
      "Website design, custom web apps, SaaS MVPs, and CRM integrations.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0a0d10",
    theme_color: "#0a0d10",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
