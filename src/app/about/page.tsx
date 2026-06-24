import type { Metadata } from "next";
import { AboutPageClient } from "@/components/pages/about-page-client";
import type { TimelineItem } from "@/components/portfolio/about-timeline";
import { siteUrl } from "@/lib/site-config";

const aboutOgImageUrl = `${siteUrl}/about/opengraph-image`;

export const metadata: Metadata = {
  title: "Tentang Saya",
  description: "Perjalanan, pengalaman, dan keahlian Aji Ayattulah Chomaini.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "tentang aji ayattulah",
    "D3 Farmasi Universitas Mulawarman",
    "laboran farmasi",
    "pengembang web samarinda",
  ],
  openGraph: {
    title: "Tentang Aji Ayattulah Chomaini",
    description:
      "Perjalanan karir, pengalaman kerja, dan keahlian di bidang farmasi dan teknologi.",
    url: `${siteUrl}/about`,
    type: "profile",
    images: [
      {
        url: aboutOgImageUrl,
        width: 1200,
        height: 630,
        alt: "Tentang Aji Ayattulah Chomaini",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang Aji Ayattulah Chomaini",
    description:
      "Perjalanan karir, pengalaman kerja, dan keahlian di bidang farmasi dan teknologi.",
    images: [aboutOgImageUrl],
  },
};

function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function formatPeriod(start: string, end: string): string {
  const startDate = new Date(`${start} 01`);
  const endDate =
    end.toLowerCase() === "sekarang"
      ? new Date("2026-06-01")
      : new Date(`${end} 01`);

  let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
  months += endDate.getMonth() - startDate.getMonth();
  months += 1;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  let durationObj = "";
  if (years > 0) {
    durationObj += `${years} thn`;
  }
  if (remainingMonths > 0) {
    if (durationObj) durationObj += " ";
    durationObj += `${remainingMonths} bln`;
  }
  if (!durationObj) {
    durationObj = "1 bln";
  }

  return `${start} - ${end} · ${durationObj}`;
}

const timelineItems: TimelineItem[] = [
  {
    period: formatPeriod("Sep 2020", "Sekarang"),
    title: "Laboran & Penanggung Jawab Gudang · Fakultas Farmasi Universitas Mulawarman",
    description:
      "Mengelola laboratorium, mengawasi penyimpanan bahan, mengatur stok gudang, serta membantu kegiatan praktikum dan administrasi laboratorium.",
    highlights: [
      "Mengelola inventaris dan stok bahan laboratorium secara digital.",
      "Mengawasi penyimpanan bahan kimia dan alat sesuai standar keamanan.",
      "Membantu kegiatan praktikum mahasiswa dan administrasi laboratorium.",
      "Mengembangkan sistem database gudang untuk efisiensi pencatatan.",
    ],
  },
  {
    period: formatPeriod("Jan 2018", "Agu 2020"),
    title: "Apotek Sehat Abadi · Bidang Farmasi",
    description:
      "Membantu pelayanan kefarmasian, pengelolaan obat, dan administrasi apotek.",
    highlights: [
      "Melayani resep dan konsultasi obat kepada pasien.",
      "Mengelola stok obat dan administrasi apotek.",
      "Memastikan ketersediaan obat sesuai kebutuhan.",
    ],
  },
  {
    period: formatPeriod("Jun 2016", "Des 2017"),
    title: "Kasir · Matahari Department Store",
    description:
      "Melayani transaksi pelanggan, mengelola pembayaran, dan memberikan pelayanan yang baik kepada konsumen.",
    highlights: [
      "Melayani transaksi pembayaran dengan akurat dan cepat.",
      "Memberikan pelayanan pelanggan yang ramah dan profesional.",
      "Mengelola laporan keuangan harian.",
    ],
  },
  {
    period: formatPeriod("Jan 2016", "Mei 2016"),
    title: "Pekerja Katering · Jasa Katering",
    description:
      "Membantu pengambilan, pengumpulan, dan penataan peralatan makan setelah kegiatan berlangsung.",
    highlights: [
      "Mengkoordinasikan pengumpulan peralatan makan.",
      "Memastikan kebersihan dan kerapian area katering.",
    ],
  },
  {
    period: formatPeriod("Mar 2015", "Des 2015"),
    title: "Operator Excavator · Alat Berat",
    description:
      "Mengoperasikan alat berat untuk mendukung pekerjaan lapangan dan operasional.",
    highlights: [
      "Mengoperasikan excavator untuk pekerjaan lapangan.",
      "Memastikan keselamatan kerja sesuai standar operasional.",
    ],
  },
  {
    period: formatPeriod("Sep 2012", "Okt 2015"),
    title: "Mahasiswa D3 Farmasi · Universitas Mulawarman",
    description:
      "Menempuh pendidikan Diploma 3 Farmasi dan meraih gelar Ahli Madya Farmasi (A.Md.Farm).",
    highlights: [
      "Mempelajari ilmu kefarmasian, teknologi obat, dan pelayanan farmasi.",
      "Praktikum laboratorium farmasi secara intensif.",
      "Lulus dengan gelar Ahli Madya Farmasi (A.Md.Farm).",
    ],
  },
];

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Tentang Aji Ayattulah Chomaini",
    url: `${siteUrl}/about`,
    mainEntity: {
      "@type": "Person",
      name: "Aji Ayattulah Chomaini",
      url: siteUrl,
      jobTitle: "Laboran & Penanggung Jawab Gudang",
    },
  };

  return (
    <>
      <script type="application/ld+json">{serializeJsonLd(aboutJsonLd)}</script>
      <AboutPageClient timelineItems={timelineItems} />
    </>
  );
}
