"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/language";

export function BlogBackLink({
  variant = "top",
}: {
  variant?: "top" | "bottom";
}) {
  const { lang } = useLanguage();
  const label =
    variant === "top"
      ? lang === "id"
        ? "Semua artikel"
        : "All posts"
      : lang === "id"
        ? "Kembali ke semua artikel"
        : "Back to all posts";

  return (
    <Link
      href="/blogs"
      className={
        variant === "top"
          ? "inline-flex items-center text-muted-foreground hover:text-[hsl(20,100%,70%)] transition-colors mb-12 group text-sm"
          : "inline-flex items-center text-muted-foreground hover:text-[hsl(20,100%,70%)] transition-colors group text-sm"
      }
    >
      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
      {label}
    </Link>
  );
}

export function BlogReadTime({ minutes }: { minutes: number }) {
  const { lang } = useLanguage();
  return (
    <div className="flex items-center gap-1.5">
      <Clock className="w-3.5 h-3.5" />
      {minutes} {lang === "id" ? "menit baca" : "min read"}
    </div>
  );
}
