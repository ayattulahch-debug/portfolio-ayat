"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
// Hero section components — loaded eagerly (above the fold, must render immediately)
import { HeroFloatingBadges } from "@/components/portfolio/hero-floating-badges";
import { HyperNameReveal } from "@/components/portfolio/hyper-name-reveal";
import { StatsMarquee } from "@/components/portfolio/stats-marquee";
import { BentoCard, BentoGrid } from "@/components/retroui/Bento";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Github, Linkedin, Phone } from "@/components/retroui/icons";

// Below-the-fold components — lazy loaded for performance
const HomeDeliveryProcess = dynamic(
  () =>
    import("@/components/portfolio/home-delivery-process").then(
      (m) => m.HomeDeliveryProcess,
    ),
  { ssr: false },
);
const HomeEngagementModel = dynamic(
  () =>
    import("@/components/portfolio/home-engagement-model").then(
      (m) => m.HomeEngagementModel,
    ),
  { ssr: false },
);
const MorphScrollShowcase = dynamic(
  () =>
    import("@/components/portfolio/morph-scroll-showcase").then(
      (m) => m.MorphScrollShowcase,
    ),
  { ssr: false },
);
const ProjectsGrid = dynamic(
  () =>
    import("@/components/portfolio/projects-grid").then((m) => m.ProjectsGrid),
  { ssr: false },
);
const RetroCodeShowcase = dynamic(
  () =>
    import("@/components/portfolio/retro-code-showcase").then(
      (m) => m.RetroCodeShowcase,
    ),
  { ssr: false },
);
const RetroTerminalSection = dynamic(
  () =>
    import("@/components/portfolio/retro-terminal-section").then(
      (m) => m.RetroTerminalSection,
    ),
  { ssr: false },
);

import type {
  GithubRepo,
} from "@/lib/portfolio-types";
import {
  githubUrl,
  linkedinUrl,
  siteHost,
  whatsappUrl,
} from "@/lib/site-config";
import { useHomeStore } from "@/store/home-store";

const traits = [
  {
    title: "Tenaga Teknis Kefarmasian",
    text: "Berpengalaman sebagai asisten tenaga teknis kefarmasian dengan pemahaman mendalam tentang pengelolaan obat dan pelayanan farmasi.",
  },
  {
    title: "Manajemen Gudang",
    text: "Mengelola inventaris, stok bahan, dan sistem penyimpanan gudang laboratorium secara efisien dan terstruktur.",
  },
  {
    title: "Pengembangan Web",
    text: "Membuat website statis dan aplikasi berbasis Google Apps Script untuk digitalisasi administrasi dan pengelolaan data.",
  },
  {
    title: "Administrasi Laboratorium",
    text: "Berpengalaman dalam mengelola administrasi laboratorium, pencatatan stok, dan monitoring persediaan bahan.",
  },
];

const focusFilters = [
  "Semua",
  "Farmasi",
  "Web",
  "Data",
  "Admin",
] as const;

type FaqItem = {
  question: string;
  answer: string;
  ctaHref?: string;
  ctaLabel?: string;
};

const faqItems: readonly FaqItem[] = [
  {
    question: "Apa latar belakang pendidikan Anda?",
    answer:
      "Saya lulusan D3 Farmasi dari Universitas Mulawarman tahun 2015 dengan gelar Ahli Madya Farmasi (A.Md.Farm).",
  },
  {
    question: "Apa pekerjaan Anda saat ini?",
    answer:
      "Saat ini saya bekerja sebagai Laboran sekaligus Penanggung Jawab Gudang di Fakultas Farmasi Universitas Mulawarman.",
  },
  {
    question: "Apa keahlian utama Anda?",
    answer:
      "Keahlian saya meliputi pengelolaan laboratorium, manajemen gudang dan inventaris, serta pembuatan website statis dan aplikasi Google Apps Script untuk administrasi.",
  },
  {
    question: "Teknologi apa yang Anda gunakan?",
    answer:
      "Saya menggunakan HTML, CSS, JavaScript untuk website statis, serta Google Apps Script dan Google Spreadsheet untuk sistem database dan pengelolaan data.",
  },
  {
    question: "Apakah proyek Anda tersedia untuk umum?",
    answer:
      "Proyek-proyek saya saat ini dibuat untuk kebutuhan pribadi dan pekerjaan. Saya terbuka untuk berbagi dan berdiskusi tentang pengembangan lebih lanjut.",
  },
  {
    question: "Bagaimana cara menghubungi Anda?",
    answer:
      "Anda dapat menghubungi saya melalui WhatsApp di 0822-1794-3322 atau email di ayattulahch@gmail.com untuk diskusi dan kolaborasi.",
    ctaHref: "https://wa.me/6282217943322",
    ctaLabel: "Hubungi via WhatsApp",
  },
] as const;

type HomePageClientProps = {
  initialRepos?: GithubRepo[];
};

export function HomePageClient({
  initialRepos,
}: HomePageClientProps) {
  const focus = useHomeStore((state) => state.focus);
  const setFocus = useHomeStore((state) => state.setFocus);

  const focusItems = [
    {
      key: "Farmasi" as const,
      title: "Keahlian Kefarmasian",
      body: "Sebagai lulusan D3 Farmasi dan Asisten Tenaga Teknis Kefarmasian, saya memiliki pemahaman tentang pengelolaan obat, pelayanan farmasi, dan administrasi apotek.",
    },
    {
      key: "Web" as const,
      title: "Pengembangan Website",
      body: "Saya membuat website statis menggunakan HTML, CSS, dan JavaScript, serta aplikasi berbasis Google Apps Script untuk membantu digitalisasi pekerjaan.",
    },
    {
      key: "Data" as const,
      title: "Pengelolaan Data & Database",
      body: "Saya mengembangkan sistem database gudang, monitoring inventaris, dan dashboard data menggunakan Google Apps Script dan Google Spreadsheet.",
    },
    {
      key: "Admin" as const,
      title: "Administrasi & Manajemen",
      body: "Berpengalaman dalam administrasi laboratorium, pengelolaan stok, pencatatan barang masuk/keluar, dan koordinasi kegiatan praktikum.",
    },
  ];

  const visibleFocusItems = focus === "Semua"
    ? focusItems
    : focusItems.filter((item) => item.key === focus);

  return (
    <div className="-mt-3 space-y-8 pb-16 sm:mt-0 sm:space-y-14">
      <StatsMarquee />

      <section
        className="relative overflow-visible border-4 border-black bg-card shadow-retro-lg"
        data-home-reveal
      >
        <div
          aria-hidden
          className="retro-stripes pointer-events-none absolute inset-0 opacity-20"
        />
        <div className="hidden sm:block">
          <HeroFloatingBadges />
        </div>

        <div className="relative z-10 overflow-hidden border-4 border-black bg-card">
          <div className="flex items-center justify-between border-b-4 border-black bg-[#d7d7d7] px-2 py-2 text-black sm:px-3 dark:bg-[#2f2f2f] dark:text-white">
            <p className="font-pixel text-[11px] font-black sm:text-xs">
              {siteHost}
            </p>
            <div className="flex gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#ffd146] text-[#5c3d00] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                -
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#52d46b] text-[#0d4f1a] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                +
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center border-2 border-black bg-[#ff6e6e] text-[#6b1010] font-black text-[10px] shadow-retro-sm sm:h-6 sm:w-6 sm:text-xs">
                x
              </span>
            </div>
          </div>

          <div className="grid gap-4 p-2 sm:gap-6 sm:p-5 md:grid-cols-[1.2fr_0.8fr] md:gap-8 md:p-10">
            <div className="order-2 space-y-4 md:order-1 md:space-y-6">
              <h1 className="font-display uppercase leading-[1.1]">
                <span className="block text-[clamp(0.95rem,6vw,2.5rem)] sm:text-[clamp(1.7rem,5.2vw,3.8rem)]">
                  Halo! Saya
                </span>
                <span className="mt-1 block text-[clamp(1.05rem,8vw,3rem)] sm:text-[clamp(1.8rem,5.6vw,4.4rem)]">
                  <span className="retro-curve-underline">
                    <HyperNameReveal text="Aji Ayattulah Chomaini." />
                  </span>
                </span>
              </h1>
              <p className="max-w-2xl border-l-4 border-black pl-3 text-xs font-medium leading-relaxed sm:pl-4 sm:text-sm md:text-lg">
                Lulusan D3 Farmasi Universitas Mulawarman yang saat ini bekerja sebagai Laboran dan Penanggung Jawab Gudang di Fakultas Farmasi. Saya juga mengembangkan website dan aplikasi berbasis Google Apps Script untuk membantu digitalisasi pengelolaan data dan administrasi.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  asChild
                  className="w-full border-4 border-black px-4 py-2 text-sm font-black uppercase tracking-wide shadow-retro retro-press sm:w-auto sm:px-6 sm:py-3 sm:text-base"
                >
                  <Link href="mailto:ayattulahch@gmail.com">Hubungi Saya</Link>
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  asChild
                  className="w-full border-4 border-black px-4 py-2 text-sm font-black uppercase tracking-wide shadow-retro retro-press sm:w-auto sm:px-6 sm:py-3 sm:text-base"
                >
                  <Link href="/project">View Projects</Link>
                </Button>
              </div>
            </div>

            <div className="order-1 mx-auto w-full max-w-56 border-4 border-black bg-primary p-2 shadow-retro-md sm:max-w-xs sm:p-3 md:order-2 md:max-w-sm">
              <div className="border-4 border-black bg-card p-0">
                <Image
                  src="https://raw.githubusercontent.com/ayattulahch-debug/gudang/main/WhatsApp%20Image%202026-06-24%20at%2009.29.34.jpeg"
                  alt="Aji Ayattulah Chomaini"
                  width={384}
                  height={384}
                  loading="eager"
                  priority
                  fetchPriority="high"
                  quality={65}
                  sizes="(max-width: 640px) 224px, (max-width: 768px) 320px, 384px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-center gap-3">
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="retro-social-icon"
                  aria-label="GitHub profile"
                >
                  <Github className="h-4 w-4" />
                </Link>
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="retro-social-icon"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>
                <Link
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="retro-social-icon"
                  aria-label="WhatsApp"
                >
                  <Phone className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Tentang Saya
        </h2>
        <BentoGrid>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase sm:text-2xl">
              Lulusan D3 Farmasi
            </p>
            <p className="mt-3 font-medium leading-relaxed">
              Lulusan D3 Farmasi Universitas Mulawarman (2012-2015) dengan gelar Ahli Madya Farmasi (A.Md.Farm).
            </p>
          </BentoCard>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase">
              Laboran & Penanggung Jawab Gudang
            </p>
            <p className="mt-2 text-sm font-medium">
              Saat ini bekerja di Fakultas Farmasi Universitas Mulawarman, mengelola laboratorium, mengawasi penyimpanan bahan, dan mengatur stok gudang.
            </p>
          </BentoCard>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase">
              Pengembang Website
            </p>
            <p className="mt-2 text-sm font-medium">
              Membuat website statis menggunakan HTML, CSS, JavaScript dan aplikasi berbasis Google Apps Script untuk membantu pengelolaan data dan inventaris.
            </p>
          </BentoCard>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase">
              Manajemen Database
            </p>
            <p className="mt-2 text-sm font-medium">
              Mengembangkan sistem database gudang bahan, monitoring inventaris, dan sistem pengajuan barang menggunakan Google Spreadsheet.
            </p>
          </BentoCard>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase">
              Administrasi Laboratorium
            </p>
            <p className="mt-2 text-sm font-medium">
              Berpengalaman dalam administrasi laboratorium, pencatatan stok, dan koordinasi kegiatan praktikum mahasiswa.
            </p>
          </BentoCard>
          <BentoCard className="min-h-48 h-full sm:col-span-1 lg:col-span-2">
            <p className="font-display text-xl uppercase">
              Belajar & Berkembang
            </p>
            <p className="mt-2 text-sm font-medium">
              Terus belajar hal baru di bidang teknologi dan farmasi untuk memberikan kontribusi lebih baik di lingkungan kerja maupun proyek pribadi.
            </p>
          </BentoCard>
        </BentoGrid>
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Keahlian Utama
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {traits.map((trait) => (
            <Card
              key={trait.title}
              className="w-full border-4 border-black bg-card shadow-retro-md retro-press"
            >
              <Card.Header>
                <Card.Title className="font-display text-2xl uppercase">
                  {trait.title}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="font-medium leading-relaxed">{trait.text}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <div data-home-reveal>
        <HomeDeliveryProcess />
      </div>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-wrap items-center gap-2">
          {focusFilters.map((item) => (
            <Button
              key={item}
              variant={focus === item ? "default" : "secondary"}
              onClick={() => setFocus(item)}
              className="border-4 border-black shadow-retro-sm uppercase"
            >
              {item}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {visibleFocusItems.map((item) => (
            <Card
              key={item.key}
              className="border-4 border-black bg-card shadow-retro-md"
            >
              <Card.Header>
                <Card.Title className="font-display text-xl uppercase">
                  {item.title}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="font-medium leading-relaxed">{item.body}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <div data-home-reveal>
        <HomeEngagementModel />
      </div>

      <section className="space-y-4" data-home-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            Featured Projects
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full sm:w-auto uppercase"
          >
            <Link href="/project">Lihat Semua</Link>
          </Button>
        </div>
        <ProjectsGrid compact limit={3} initialRepos={initialRepos} />
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Testimoni
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {[
            {
              quote:
                "Sistem database gudang yang dibuat sangat membantu pencatatan stok bahan di laboratorium kami.",
              by: "Rekan Kerja, Fakultas Farmasi",
            },
            {
              quote:
                "Website pengajuan barang mempermudah proses administrasi dan monitoring persediaan.",
              by: "Staf Laboratorium",
            },
            {
              quote:
                "Kombinasi pengetahuan farmasi dan teknologi memberikan solusi yang praktis dan efisien.",
              by: "Kolega",
            },
          ].map((item) => (
            <Card
              key={item.by}
              className="flex h-full w-full flex-col border-4 border-black bg-card shadow-retro-md retro-press"
            >
              <Card.Content className="flex h-full min-h-44 flex-col gap-4">
                <p className="text-lg font-bold leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-auto text-sm font-black uppercase text-muted-foreground">
                  {item.by}
                </p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Proyek Saya
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            {
              title: "Sistem Database Gudang Bahan",
              desc: "Aplikasi untuk mencatat stok bahan, barang masuk, barang keluar, dan monitoring persediaan gudang secara digital.",
              tech: "Google Apps Script & Google Spreadsheet",
            },
            {
              title: "Sistem Pengajuan Barang",
              desc: "Website sederhana untuk membantu pencatatan pengajuan barang dan pengecekan barang yang telah diterima.",
              tech: "HTML, CSS, JavaScript, Google Apps Script",
            },
            {
              title: "Dashboard Monitoring Data",
              desc: "Dashboard untuk menampilkan data inventaris dan laporan secara lebih mudah dibaca.",
              tech: "HTML, CSS, JavaScript",
            },
            {
              title: "Website Administrasi",
              desc: "Website untuk kebutuhan administrasi sehari-hari agar proses kerja menjadi lebih efisien.",
              tech: "HTML, CSS, JavaScript, Google Apps Script",
            },
          ].map((project) => (
            <Card
              key={project.title}
              className="flex h-full w-full flex-col border-4 border-black bg-card shadow-retro-md retro-press"
            >
              <Card.Header>
                <Card.Title className="font-display text-xl uppercase">
                  {project.title}
                </Card.Title>
                <Card.Description className="mt-2 text-base leading-relaxed">
                  {project.desc}
                </Card.Description>
              </Card.Header>
              <Card.Content>
                <span className="inline-block border-2 border-black bg-primary px-3 py-1 text-xs font-black uppercase text-primary-foreground shadow-retro-sm">
                  {project.tech}
                </span>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section
        className="border-4 border-black bg-primary p-6 shadow-retro-lg sm:p-8 md:p-10"
        data-home-reveal
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl uppercase text-primary-foreground sm:text-4xl md:text-5xl">
              Mari Terhubung
            </h2>
            <p className="max-w-xl text-sm font-medium leading-relaxed text-primary-foreground/90 sm:text-base">
              Tertarik untuk berdiskusi, berkolaborasi, atau memiliki pertanyaan? Silakan hubungi saya melalui WhatsApp atau email.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="w-full border-4 border-black bg-card text-card-foreground px-6 py-3 font-black uppercase shadow-retro retro-press sm:w-auto"
            >
              <Link href="/contact">Hubungi Saya</Link>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              asChild
              className="w-full border-4 border-black px-6 py-3 font-black uppercase shadow-retro retro-press sm:w-auto"
            >
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="space-y-4" data-home-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">FAQ</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {faqItems.map((item) => (
            <Card
              key={item.question}
              className="flex h-full w-full flex-col border-4 border-black bg-card shadow-retro-md retro-press"
            >
              <Card.Header>
                <Card.Title className="font-display text-xl uppercase">
                  {item.question}
                </Card.Title>
              </Card.Header>
              <Card.Content className="flex flex-1 flex-col gap-3">
                <p className="font-medium leading-relaxed">{item.answer}</p>
                {item.ctaHref && item.ctaLabel ? (
                  <Button
                    asChild
                    className="mt-auto w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
                  >
                    <Link href={item.ctaHref}>{item.ctaLabel}</Link>
                  </Button>
                ) : null}
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <div data-home-reveal>
        <MorphScrollShowcase />
      </div>

      <div data-home-reveal>
        <RetroCodeShowcase />
      </div>

      <div data-home-reveal>
        <RetroTerminalSection />
      </div>
    </div>
  );
}
