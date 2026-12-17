import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { HeroSection } from "@/components/sections/hero-section";
import { PainSection, DesiresSection } from "@/components/sections/pain-desires";
import { AboutMeSection, WhyMeSection, CasesSection } from "@/components/sections/why-cases";
import { FundingSection, ProcessSection } from "@/components/sections/funding-process";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { BookingModal } from "@/components/booking-modal";
import { HERO_IMG } from "@/lib/landing-content";

/** Global scroll-reveal: observes every `.reveal` element on the page. */
function useGlobalReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    if (els.length === 0) return;
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "InclusIA Experience — Experiencias inmersivas con IA para espacios culturales",
      },
      {
        name: "description",
        content:
          "Convierte tu museo o espacio cultural en una experiencia inmersiva que atrae a más público. Rutas accesibles con lectura fácil, acceso por QR/NFC sin descargas y documentación para convocatorias públicas.",
      },
      {
        property: "og:title",
        content: "InclusIA Experience — Experiencias inmersivas con IA para espacios culturales",
      },
      {
        property: "og:description",
        content:
          "Convierte tu museo o espacio cultural en una experiencia inmersiva que atrae a más público. Diagnóstico gratuito y ruta demo jugable.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMG },
    ],
  }),
  component: Index,
});

function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  useGlobalReveal();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />
      <PainSection />
      <DesiresSection />
      <AboutMeSection />
      <WhyMeSection />
      <CasesSection />
      <FundingSection />
      <ProcessSection />
      <FinalCtaSection onBook={() => setBookingOpen(true)} />
      <SiteFooter />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
