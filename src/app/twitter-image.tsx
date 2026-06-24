import { buildTwitterImage, ogContentType, ogSize } from "@/lib/og-image";

export const alt = "Aji Ayattulah Chomaini portfolio social card";
export const size = ogSize;
export const contentType = ogContentType;

export default function TwitterImage() {
  return buildTwitterImage({
    eyebrow: "Membangun Solusi Sederhana",
    title: "Aji Chomaini",
    subtitle: "Laboran | Pengembang Web | Google Apps Script",
    accent: "secondary",
  });
}
