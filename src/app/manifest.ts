import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aji Ayattulah Chomaini Portfolio",
    short_name: "Aji Chomaini",
    description:
      "Laboran, Penanggung Jawab Gudang, dan Pengembang Website.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff5e6",
    theme_color: "#ff7a00",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
