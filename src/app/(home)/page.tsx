import type { Metadata } from "next";
import { HomePageClient } from "@/components/portfolio/home-page-client";
import {
  getGithubRepos,
} from "@/lib/server/portfolio-data";
import {
  githubUrl,
  linkedinUrl,
  ogImageUrl,
  siteUrl,
  whatsappUrl,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: "Aji Ayattulah Chomaini",
  },
  description:
    "Portfolio Aji Ayattulah Chomaini, Laboran & Penanggung Jawab Gudang Fakultas Farmasi, serta Pengembang Website dan Google Apps Script.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Aji Ayattulah Chomaini",
    "Laboran Farmasi",
    "Pengembang Web",
    "Google Apps Script",
    "D3 Farmasi Universitas Mulawarman",
    "Portfolio Samarinda",
  ],
  openGraph: {
    title: "Aji Ayattulah Chomaini | Laboran & Pengembang Web",
    description:
      "Lulusan D3 Farmasi Universitas Mulawarman. Berpengalaman di bidang farmasi, laboratorium, dan pengembangan website.",
    url: siteUrl,
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Aji Ayattulah Chomaini Portfolio Home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aji Ayattulah Chomaini",
    description:
      "Laboran, Penanggung Jawab Gudang, dan Pengembang Website.",
    images: [ogImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

async function safeFetch<T>(fallback: T, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const initialRepos = await safeFetch([], () => getGithubRepos());

  const homepageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Aji Ayattulah Chomaini Portfolio",
    url: siteUrl,
    description: "Portfolio Laboran Farmasi & Pengembang Web.",
    mainEntity: {
      "@type": "Person",
      name: "Aji Ayattulah Chomaini",
      url: siteUrl,
      sameAs: [
        githubUrl,
        linkedinUrl,
        whatsappUrl,
      ].filter(Boolean),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: siteUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homepageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <HomePageClient
        initialRepos={initialRepos}
      />
    </>
  );
}
