import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/language";

const EXPERIENCE_ID: Record<number, { title: string; company: string; description: string[] }> = {
  1: {
    title: "Freelance IT Project Assistant & AI Automation Engineer",
    company: "Independen · Depok, Indonesia",
    description: [
      "Merancang Javier - sistem orkestrasi AI Agent dua-ruang berbasis Hermes Agent dengan capaian 96,7% End-to-End TSR dan 96,9% QA Pass Rate pada 30 skenario UMKM di 30 kota/kabupaten.",
      "Membangun sistem internal live Otomatisasi Dokumen Kerja Sama (MoA & IA) untuk LKKI STT-NF menggunakan n8n, Telegram Bot, Google Workspace, dan auto-generate dokumen Word (.docx).",
      "Membantu berbagai klien dalam pengembangan web, troubleshooting teknis, dan integrasi workflow automation end-to-end.",
    ],
  },
  2: {
    title: "Studi Independen - Peserta AI for Business",
    company: "Nurul Fikri Academy (NF Academy)",
    description: [
      "Merancang dan mengimplementasikan solusi GenAI, LLM, RAG, dan Agentic AI untuk operasional bisnis dengan prinsip keamanan dan etika AI.",
      "Membangun chatbot AI interaktif berbasis n8n yang terintegrasi ke kanal web dan Telegram untuk otomatisasi layanan informasi.",
      "Mengotomatisasi workflow lintas divisi pemasaran, keuangan, dan SDM - menyelesaikan 3 final project workflow automation kompleks.",
    ],
  },
  3: {
    title: "Studi Independen - Peserta Fullstack Web Developer",
    company: "Nurul Fikri Academy (NF Academy)",
    description: [
      "Membangun antarmuka web responsif menggunakan React, JavaScript ES6, Tailwind CSS, dan Bootstrap yang terintegrasi dengan backend API.",
      "Mengembangkan arsitektur backend, basis data relasional, dan REST API menggunakan PHP, Laravel, dan MySQL.",
      "Memimpin final project Gizimon MBG sebagai Project Manager & Frontend Developer dengan metodologi Agile serta Git/GitHub.",
    ],
  },
  4: {
    title: "Praktik Kerja Lapangan - Departemen LQA",
    company: "PT Gunanusa Eramandiri · Magang Industri",
    description: [
      "Melaksanakan pengujian mutu produk, stability test, dan benchmarking untuk menjaga kesesuaian standar kualitas industri (nilai BAIK).",
      "Menyiapkan sampel pelanggan, trial produk, serta mock-up formula inovasi untuk mendukung pengembangan produk.",
      "Meninjau data hasil uji laboratorium dan stock opname bahan secara berkala demi akurasi dokumentasi.",
    ],
  },
  5: {
    title: "S1 Sistem Informasi (IPK 3,99 / 4,00) & Sertifikasi",
    company: "STT Terpadu Nurul Fikri · BNSP · freeCodeCamp · n8n · ASEAN Foundation",
    description: [
      "Mahasiswa S1 Sistem Informasi (IPK 3,99/4,00) - Tugas Akhir Jalur Publikasi Berdampak (2027): Evaluasi Kinerja AI Agent Berbasis Hermes Agent dalam Orkestrasi Workflow Digital Agency Menggunakan TSR.",
      "Sertifikasi Nasional (2026): BNSP Artificial Intelligence Management (LSP Teknologi Informatika Bisnis Digital) & BNSP Junior Web Developer (LSP Teknologi Digital).",
      "Sertifikasi Teknis (2026): freeCodeCamp Python Developer (300 jam) & Responsive Web Design (300 jam), AI Ready ASEAN (ASEAN Foundation & Google.org), n8n Academy N8N101 & N8N102.",
    ],
  },
};

const ExperienceSection = () => {
  const { lang } = useLanguage();
  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center min-h-[120vh] py-16 md:py-20"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title={lang === "id" ? "Pengalaman" : "Experience"}
          desc={lang === "id" ? "Perjalanan profesional, pendidikan & sertifikasi saya." : "My professional journey."}
          className="static md:sticky mb-10 md:mb-16 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">
          {/* Connector Line - simplified to a subtle border */}
          <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-border hidden md:block -translate-x-1/2" />

          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  const { lang } = useLanguage();
  const localized = lang === "id" ? EXPERIENCE_ID[experience.id] : undefined;
  const title = localized?.title ?? experience.title;
  const company = localized?.company ?? experience.company;
  const description = localized?.description ?? experience.description;
  return (
    // under preloader: no hidden start style so server html shows the text; remount -> reveal as before
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "group bg-card text-card-foreground border-border",
          "hover:border-primary/20 transition-colors duration-300",
          "shadow-sm hover:shadow-md"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {title}
              </CardTitle>
              <div className="text-base font-medium text-muted-foreground">
                {company}
              </div>
            </div>
            <ol className="relative flex flex-col gap-2.5 md:items-end">
              {experience.periods.length > 1 && (
                <span className="absolute left-[3.5px] md:left-auto md:right-[3.5px] top-2 bottom-2 w-px bg-border" />
              )}
              {experience.periods.map((p, i) => {
                const active = p.end === "Present";
                return (
                  <li
                    key={i}
                    className={cn(
                      "relative flex items-center gap-2.5 md:flex-row-reverse font-mono text-xs",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span className="relative flex size-2 shrink-0">
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                      )}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          active
                            ? "bg-emerald-500"
                            : "border border-muted-foreground/50 bg-card"
                        )}
                      />
                    </span>
                    {lang === "id"
                      ? p.start.replace("Oct", "Okt").replace("Dec", "Des")
                      : p.start}{" "}
                    -{" "}
                    {lang === "id"
                      ? p.end
                          .replace("Present", "Sekarang")
                          .replace("Oct", "Okt")
                          .replace("Dec", "Des")
                      : p.end}
                  </li>
                );
              })}
            </ol>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <ul className="list-disc list-outside ml-4 space-y-2 text-base text-muted-foreground leading-relaxed">
            {description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent"
                >
                  {/* mono until card hover -> less noise across 10+ logos */}
                  <img
                    src={skill.icon}
                    alt=""
                    className="w-3.5 h-3.5 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
