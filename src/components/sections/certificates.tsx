"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { ScrollArea } from "../ui/scroll-area";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import ScrollingPreview from "../scrolling-preview";
import { CERTIFICATES, Certificate } from "@/data/certificates";
import { useLanguage } from "@/contexts/language";
import { cn } from "@/lib/utils";

const CertificatesSection = () => {
  const { lang } = useLanguage();

  return (
    <SectionWrapper
      id="certificates"
      className="max-w-7xl mx-auto py-16 md:py-24 px-4"
    >
      <SectionHeader
        id="certificates"
        title={lang === "id" ? "Sertifikat" : "Certificates"}
        desc={
          lang === "id"
            ? "Sertifikasi kompetensi nasional & pelatihan terverifikasi."
            : "Validated national credentials and technical certifications."
        }
        className="static md:sticky mb-10 md:mb-16 mt-0"
      />

      {/* Asymmetric Bento grid (2/3 + 1/3, then 1/3 + 2/3) on md+, 1-col on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {CERTIFICATES.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const CertificateCard = ({ cert }: { cert: Certificate }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { lang } = useLanguage();
  const title = lang === "id" ? cert.titleId : cert.title;
  const category = lang === "id" ? cert.categoryId : cert.category;
  const description = lang === "id" ? cert.descriptionId : cert.description;

  return (
    <div className={cn("w-full", cert.spanClass)}>
      <ResponsiveDialog>
        <ResponsiveDialogTrigger className="bg-transparent block w-full text-left">
          <div
            className={cn(
              "group relative w-full rounded-lg overflow-hidden ring-1 ring-white/5",
              cert.heightClass
            )}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
          >
            <ScrollingPreview
              src={cert.preview}
              alt={title}
              bg={cert.bg}
              isHovered={isHovered}
            />
            <div className="absolute w-full h-28 bottom-0 left-0 bg-gradient-to-t from-background via-background/85 to-transparent pointer-events-none z-10">
              <div className="flex flex-col h-full items-start justify-end p-4 gap-1">
                <div className="text-base sm:text-lg font-semibold leading-snug text-left [text-shadow:0_1px_4px_rgba(0,0,0,0.6)] line-clamp-1">
                  {title}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs bg-primary text-primary-foreground rounded-lg w-fit px-2 py-0.5">
                    {category}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {cert.issuer} · {cert.year}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          {/* Sticky header */}
          <div className="shrink-0 border-b border-border bg-background/80 backdrop-blur-sm px-4 sm:px-8 py-4 sm:py-5">
            <div className="flex items-start sm:items-center justify-between gap-3">
              <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3 min-w-0">
                <ResponsiveDialogTitle className="font-display text-lg sm:text-xl md:text-2xl font-bold text-foreground tracking-tight">
                  {title}
                </ResponsiveDialogTitle>
                <ResponsiveDialogDescription className="sr-only">
                  {title} - {cert.issuer} ({cert.year})
                </ResponsiveDialogDescription>
                <span className="shrink-0 text-[10px] sm:text-[11px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-2.5 sm:px-3 py-0.5">
                  {category}
                </span>
              </div>
              <div className="shrink-0 flex items-center gap-3">
                <Link href={cert.file} target="_blank" rel="noopener noreferrer">
                  <button className="group flex items-center gap-2 bg-primary text-primary-foreground text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-1.5 rounded-full hover:bg-primary/80 transition-colors">
                    {lang === "id" ? "Buka Asli" : "Open File"}
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Scrollable content */}
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-4 sm:px-8 py-6 sm:py-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground font-mono">
                <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                  <Award className="w-4 h-4" />
                  {cert.issuer}
                </span>
                <span>·</span>
                <span>{cert.year}</span>
              </div>

              <p className="font-mono text-sm sm:text-base text-muted-foreground leading-relaxed">
                {description}
              </p>

              <div className="overflow-hidden rounded-xl border border-border bg-secondary/20 p-2 sm:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.preview}
                  alt={title}
                  className="w-full h-auto max-h-[65vh] object-contain mx-auto rounded-lg"
                />
              </div>
            </div>
          </ScrollArea>
        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default CertificatesSection;
