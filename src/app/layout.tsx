import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import { Bungee, Press_Start_2P, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { AnimePageAnimator } from "@/components/layout/anime-page-animator";
import { Footer } from "@/components/layout/footer";
import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { GoogleTagManager } from "@/components/layout/google-tag-manager";
import { Navbar } from "@/components/layout/navbar";
import { RouteProgressBar } from "@/components/layout/route-progress-bar";
import { ThemeProvider } from "@/components/theme-provider";
import {
  githubUrl,
  linkedinUrl,
  ogImageUrl,
  siteUrl,
  whatsappUrl,
} from "@/lib/site-config";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

const bungee = Bungee({
  variable: "--font-bungee",
  weight: "400",
  subsets: ["latin"],
});

const BusinessScaleNotice = dynamic(
  () =>
    import("@/components/layout/business-scale-notice").then(
      (module) => module.BusinessScaleNotice,
    ),
  {
    loading: () => null,
  },
);

const CookieNotice = dynamic(
  () =>
    import("@/components/layout/cookie-notice").then(
      (module) => module.CookieNotice,
    ),
  {
    loading: () => null,
  },
);

const ReleaseUpdateNotice = dynamic(
  () =>
    import("@/components/layout/release-update-notice").then(
      (module) => module.ReleaseUpdateNotice,
    ),
  {
    loading: () => null,
  },
);

const BusinessInquiryPopup = dynamic(
  () =>
    import("@/components/layout/business-inquiry-popup").then(
      (module) => module.BusinessInquiryPopup,
    ),
  {
    loading: () => null,
  },
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Aji Ayattulah Chomaini Portfolio",
  title: {
    default: "Aji Ayattulah Chomaini | Laboran & Pengembang Web",
    template: "%s | Aji Ayattulah Chomaini",
  },
  description:
    "Portfolio pribadi Aji Ayattulah Chomaini. Lulusan D3 Farmasi, Laboran, Penanggung Jawab Gudang, dan Pengembang Website.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Aji Ayattulah Chomaini",
    "Laboran Farmasi",
    "Pengembang Web",
    "Google Apps Script",
    "Website Statis",
    "Manajemen Gudang",
    "D3 Farmasi",
    "Universitas Mulawarman",
    "Portfolio",
    "Samarinda",
    "Indonesia",
  ],
  creator: "Aji Ayattulah Chomaini",
  publisher: "Aji Ayattulah Chomaini",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Aji Ayattulah Chomaini | Laboran & Pengembang Web",
    description:
      "Lulusan D3 Farmasi Universitas Mulawarman. Laboran, Penanggung Jawab Gudang, dan Pengembang Website.",
    url: siteUrl,
    siteName: "Aji Ayattulah Chomaini",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Aji Ayattulah Chomaini Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aji Ayattulah Chomaini",
    description:
      "Laboran, Penanggung Jawab Gudang, dan Pengembang Website.",
    images: [ogImageUrl],
    creator: "@aji_ayattulah",
  },
};

export function generateViewport(): Viewport {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#ff7a00" },
      { media: "(prefers-color-scheme: dark)", color: "#ff9d00" },
    ],
    colorScheme: "light dark",
  };
}

const DEFAULT_GTM_ID = "GTM-5BQ5RPW2";
const DEFAULT_GA_ID = "G-SDJ0K1Y70X";

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto'||stored==='system')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=(mode==='auto'||mode==='system')?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'||mode==='system'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || DEFAULT_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_ID;
  const shouldLoadAnalytics = process.env.NODE_ENV === "production";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Aji Ayattulah Chomaini",
    url: siteUrl,
    jobTitle: "Laboran & Penanggung Jawab Gudang",
    sameAs: [
      githubUrl,
      linkedinUrl,
      whatsappUrl,
    ].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Samarinda",
      addressRegion: "Kalimantan Timur",
      addressCountry: "ID",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aji Ayattulah Chomaini",
    url: siteUrl,
    inLanguage: "id",
    publisher: {
      "@type": "Person",
      name: "Aji Ayattulah Chomaini",
      url: siteUrl,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/project?query={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const shellFallback = (
    <div className="fixed inset-0 z-80 flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-lg border-4 border-black bg-card p-4 shadow-retro-lg sm:p-6">
        <p className="font-pixel text-2xl uppercase text-foreground sm:text-3xl">
          Aji Ayattulah Chomaini
        </p>
        <p className="mt-2 text-sm font-black uppercase text-muted-foreground sm:text-base">
          Memuat halaman
          <span className="animate-dots" />
        </p>
        <div className="mt-5 h-7 border-4 border-black bg-muted p-1 sm:h-8">
          <div className="h-full w-full animate-pulse border-2 border-black bg-primary" />
        </div>
      </div>
    </div>
  );

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Required to set theme class before hydration and prevent flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="preconnect"
          href="https://avatars.githubusercontent.com"
          crossOrigin=""
        />
        <link rel="dns-prefetch" href="https://avatars.githubusercontent.com" />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${bungee.variable} ${pressStart.variable} antialiased`}
      >
        {shouldLoadAnalytics && gtmId ? (
          <GoogleTagManager gtmId={gtmId} />
        ) : null}
        {shouldLoadAnalytics && gaId ? <GoogleAnalytics gaId={gaId} /> : null}
        <Suspense fallback={shellFallback}>
          <ThemeProvider>
            <RouteProgressBar />
            <AnimePageAnimator />
            <div className="relative flex min-h-screen flex-col overflow-x-hidden">
              <Navbar />
              <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-24 sm:pt-28">
                {children}
              </main>
              <Footer />
              <BusinessScaleNotice />
              <BusinessInquiryPopup />
              <CookieNotice />
              <ReleaseUpdateNotice />
            </div>
          </ThemeProvider>
        </Suspense>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
