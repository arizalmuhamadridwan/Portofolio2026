"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language";

const ContactSection = () => {
  const { lang } = useLanguage();
  return (
    <SectionWrapper id="contact" className="max-w-7xl mx-auto pt-16 md:pt-24 pb-8 md:pb-12">
      <SectionHeader id='contact' className="static md:sticky mb-8 md:mb-10" title={
        lang === "id" ? (
          <>
            MARI BEKERJA <br />
            SAMA
          </>
        ) : (
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        )} />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] px-4 md:mx-4">
        <Card className="w-full bg-white/70 dark:bg-black/70 backdrop-blur-sm rounded-xl mt-4 md:mt-8">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-4xl">
              {lang === "id" ? "Form Kontak" : "Contact Form"}
            </CardTitle>
            <CardDescription>
              {lang === "id" ? "Hubungi saya langsung di " : "Please contact me directly at "}
              <a
                target="_blank"
                href={`mailto:${config.email}`}
                className="text-foreground underline cursor-can-hover rounded-lg"
              >
                {config.email}
              </a>{" "}
              {lang === "id" ? "atau kirim pesan melalui form ini." : "or drop your info here."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
