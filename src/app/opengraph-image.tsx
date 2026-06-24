import { buildOgImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Aji Ayattulah Chomaini Portfolio preview";
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return buildOgImage({
    eyebrow: "Aji Ayattulah Chomaini Portfolio",
    title: "Aji Chomaini",
    subtitle: "Laboran | Penanggung Jawab Gudang | Pengembang Web",
    accent: "primary",
  });
}
