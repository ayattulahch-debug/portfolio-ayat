import type { Metadata } from "next";
import { ContactPageClient } from "@/components/pages/contact-page-client";
import { siteUrl } from "@/lib/site-config";

const contactOgImageUrl = `${siteUrl}/contact/opengraph-image`;

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Aji Ayattulah Chomaini untuk diskusi, kolaborasi, dan pertanyaan.",
  alternates: {
    canonical: "/contact",
  },
  keywords: [
    "kontak aji ayattulah",
    "hubungi laboran farmasi",
    "pengembang web samarinda",
  ],
  openGraph: {
    title: "Kontak Aji Ayattulah Chomaini",
    description:
      "Silakan hubungi untuk diskusi proyek, kolaborasi, atau pertanyaan.",
    url: `${siteUrl}/contact`,
    type: "website",
    images: [
      {
        url: contactOgImageUrl,
        width: 1200,
        height: 630,
        alt: "Kontak Aji Ayattulah Chomaini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontak Aji Ayattulah Chomaini",
    description:
      "Silakan hubungi untuk diskusi proyek, kolaborasi, atau pertanyaan.",
    images: [contactOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Kontak Aji Ayattulah Chomaini",
    url: `${siteUrl}/contact`,
    description:
      "Halaman kontak untuk diskusi proyek dan kolaborasi.",
  };

  return (
    <>
      <script type="application/ld+json">
        {serializeJsonLd(contactJsonLd)}
      </script>
      <ContactPageClient />
    </>
  );
}
