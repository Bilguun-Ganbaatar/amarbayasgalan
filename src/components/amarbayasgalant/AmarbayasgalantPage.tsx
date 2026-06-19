"use client";

import { Box, useComputedColorScheme } from "@mantine/core";
import { useState } from "react";
import { ContactSection } from "./ContactSection";
import { FactStrip } from "./FactStrip";
import { Footer } from "./Footer";
import { GallerySection } from "./GallerySection";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { HistorySection } from "./HistorySection";
import { InfoFaqSection } from "./InfoFaqSection";
import { VisitSection } from "./VisitSection";
import { content, type Language } from "./data";
import { DonateSection } from "./DonateSection";

export type AmarPalette = {
  bg: string;
  section: string;
  text: string;
  muted: string;
  card: string;
  border: string;
  accent: string;
  accent2: string;
};

export const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

export function AmarbayasgalantPage() {
  const [lang, setLang] = useState<Language>("mn");
  const t = content[lang];

  const colorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  const isDark = colorScheme === "dark";

  const palette: AmarPalette = {
    bg: isDark ? "#0f0b08" : "#fff8ea",
    section: isDark ? "#160f0a" : "#fff1d2",
    text: isDark ? "#fff7e8" : "#2b1a12",
    muted: isDark ? "#cdbda9" : "#6b5a4c",
    card: isDark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.78)",
    border: isDark ? "rgba(255,255,255,0.12)" : "rgba(116,70,37,0.16)",
    accent: "#b45f2a",
    accent2: "#e2a843",
  };

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: palette.bg,
        color: palette.text,
        overflow: "hidden",
        paddingTop: 76,
      }}
    >
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        palette={palette}
      />
      <Hero hero={t.hero} facts={t.facts} isDark={isDark} />{" "}
      <FactStrip palette={palette} stats={t.quickStats} />
      <HistorySection palette={palette} t={t} />
      <VisitSection palette={palette} t={t} />
      <GallerySection palette={palette} t={t} />
      <InfoFaqSection palette={palette} t={t} />
      <DonateSection donate={t.donate} isDark={isDark} palette={palette} />
      <ContactSection t={t} />
      <Footer isDark={isDark} palette={palette} t={t} />
    </Box>
  );
}
