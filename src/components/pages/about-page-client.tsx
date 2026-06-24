"use client";

import { animate } from "animejs";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  AboutTimeline,
  type TimelineItem,
} from "@/components/portfolio/about-timeline";
import { Button } from "@/components/retroui/Button";
import { Card } from "@/components/retroui/Card";
import { Github, Linkedin, Phone } from "@/components/retroui/icons";
import { githubUrl, linkedinUrl, whatsappUrl } from "@/lib/site-config";

type AboutPageClientProps = {
  timelineItems: TimelineItem[];
};

export function AboutPageClient({ timelineItems }: AboutPageClientProps) {
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = aboutRef.current;
    if (!root) {
      return;
    }

    const revealTargets = root.querySelectorAll("[data-about-reveal]");
    const dnaTargets = root.querySelectorAll("[data-about-dna]");
    const principleTargets = root.querySelectorAll("[data-about-principle]");

    animate(revealTargets, {
      opacity: [0, 1],
      translateY: [18, 0],
      delay: (_: unknown, index: number) => index * 70,
      duration: 320,
      ease: "outQuad",
    });

    animate(dnaTargets, {
      opacity: [0, 1],
      translateY: [14, 0],
      delay: (_: unknown, index: number) => 180 + index * 50,
      duration: 280,
      ease: "outQuad",
    });

    animate(principleTargets, {
      opacity: [0, 1],
      translateY: [14, 0],
      delay: (_: unknown, index: number) => 320 + index * 50,
      duration: 280,
      ease: "outQuad",
    });
  }, []);

  return (
    <div ref={aboutRef} className="space-y-8 pb-16">
      <section
        className="border-4 border-black bg-card p-6 shadow-retro-lg md:p-8"
        data-about-reveal
      >
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-xs border-4 border-black bg-primary p-3 shadow-retro-md">
            <div className="border-4 border-black bg-card p-0">
              <Image
                src="https://raw.githubusercontent.com/ayattulahch-debug/gudang/main/WhatsApp%20Image%202026-06-24%20at%2009.29.34.jpeg"
                alt="Aji Ayattulah Chomaini"
                width={420}
                height={420}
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

          <div>
            <h1 className="font-pixel text-3xl uppercase sm:text-4xl md:text-5xl">
              Tentang Saya
            </h1>
            <div className="mt-5 space-y-4 text-sm font-medium leading-relaxed sm:text-base md:text-lg">
              <p>
                Halo, saya Aji Ayattulah Chomaini, lulusan D3 Farmasi dari Universitas Mulawarman tahun 2015 dengan gelar Ahli Madya Farmasi (A.Md.Farm).
              </p>
              <p>
                Saat ini saya bekerja sebagai Laboran sekaligus Penanggung Jawab Gudang di Fakultas Farmasi Universitas Mulawarman. Saya memiliki pengalaman di bidang farmasi, laboratorium, dan pengelolaan gudang.
              </p>
              <p>
                Selain kemampuan di bidang kefarmasian, saya juga memiliki minat dalam pengembangan teknologi, khususnya pembuatan website statis dan aplikasi berbasis Google Apps Script untuk membantu pengelolaan data dan inventaris secara lebih efisien.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
              >
                <Link href="/project">Lihat Proyek</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
              >
                <Link href="mailto:ayattulahch@gmail.com">
                  Hubungi Saya
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Bidang Keahlian
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: "Kefarmasian",
              detail:
                "Lulusan D3 Farmasi dengan pemahaman tentang pengelolaan obat, pelayanan farmasi, dan administrasi apotek.",
            },
            {
              title: "Laboratorium",
              detail:
                "Berpengalaman mengelola laboratorium, menyiapkan bahan praktikum, dan mengawasi penyimpanan bahan kimia.",
            },
            {
              title: "Pengembangan Web",
              detail:
                "Membuat website statis dan aplikasi Google Apps Script untuk digitalisasi pengelolaan data dan inventaris.",
            },
          ].map((item) => (
            <Card
              key={item.title}
              className="border-4 border-black bg-secondary shadow-retro-md"
              data-about-principle
            >
              <Card.Header>
                <Card.Title className="font-display text-2xl uppercase text-secondary-foreground">
                  {item.title}
                </Card.Title>
              </Card.Header>
              <Card.Content>
                <p className="font-medium leading-relaxed text-secondary-foreground">
                  {item.detail}
                </p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Keahlian Teknis
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[
            "Asisten Tenaga Teknis Kefarmasian (TTK) dengan pemahaman mendalam tentang obat dan pelayanan farmasi.",
            "Pengelolaan gudang dan inventaris bahan secara terstruktur dan efisien.",
            "Pembuatan website statis menggunakan HTML, CSS, dan JavaScript.",
            "Pengembangan sistem database dan aplikasi dengan Google Apps Script & Google Spreadsheet.",
          ].map((point) => (
            <Card
              key={point}
              className="border-4 border-black bg-card shadow-retro-md"
              data-about-dna
            >
              <Card.Content>
                <p className="font-medium leading-relaxed">{point}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4" data-about-reveal>
        <h2 className="font-display text-3xl uppercase sm:text-4xl">
          Cara Saya Bekerja
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            "Teliti dan terstruktur: setiap pekerjaan dilakukan dengan perencanaan dan pencatatan yang rapi.",
            "Solusi praktis: fokus pada solusi sederhana yang dapat langsung diterapkan dan bermanfaat.",
            "Terus belajar: selalu mempelajari hal baru untuk meningkatkan kualitas kerja dan efisiensi.",
          ].map((item) => (
            <Card
              key={item}
              className="border-4 border-black bg-card shadow-retro-md"
              data-about-principle
            >
              <Card.Content>
                <p className="font-medium leading-relaxed">{item}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section
        className="border-4 border-black bg-primary p-6 shadow-retro-lg md:p-8"
        data-about-reveal
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-3xl uppercase text-primary-foreground sm:text-4xl">
            Pengalaman Kerja
          </h2>
          <Button
            asChild
            variant="secondary"
            className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
          >
            <Link href={linkedinUrl} target="_blank" rel="noreferrer noopener">
              Lihat di LinkedIn
            </Link>
          </Button>
        </div>
        <AboutTimeline items={timelineItems} />
      </section>
    </div>
  );
}
