import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { HeroScroll } from "@/components/landing/HeroScroll";
import { HomeAbout } from "@/components/landing/HomeAbout";
import { Features } from "@/components/landing/Features";

import cosmicJourneyVideo from "@/assets/our-cosmic-journey.mp4";
import processBg from "@/assets/process_fabrication.png";

// Code-split below-the-fold sections to keep initial homepage JS minimal and fast
const ShftHero = lazy(() => import("@/components/landing/ShftHero").then((m) => ({ default: m.ShftHero })));
const Projects = lazy(() => import("@/components/landing/Projects").then((m) => ({ default: m.Projects })));
const ImageAutoSlider = lazy(() => import("@/components/ui/image-auto-slider").then((m) => ({ default: m.ImageAutoSlider })));
const Process = lazy(() => import("@/components/landing/Process").then((m) => ({ default: m.Process })));
const ScrollExpandMedia = lazy(() => import("@/components/ui/scroll-expansion-hero").then((m) => ({ default: m.ScrollExpandMedia })));
const Clients = lazy(() => import("@/components/landing/Clients").then((m) => ({ default: m.Clients })));
const Testimonials = lazy(() => import("@/components/landing/Testimonials").then((m) => ({ default: m.Testimonials })));
const CTABanner = lazy(() => import("@/components/landing/CTABanner").then((m) => ({ default: m.CTABanner })));
const Footer = lazy(() => import("@/components/landing/Footer").then((m) => ({ default: m.Footer })));

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Tex & Turnkey Interiors | Luxury Turnkey Fit-Out & Bespoke Joinery Dubai" },
      {
        name: "description",
        content:
          "Experience unparalleled craftsmanship with Tex & Turnkey Interiors. We specialize in luxury turnkey fit-outs, bespoke joinery, and high-end interior solutions for residential, hospitality, and commercial spaces in Dubai and globally.",
      },
      {
        property: "og:title",
        content: "Tex & Turnkey Interiors | Luxury Turnkey Fit-Out & Bespoke Joinery Dubai",
      },
      {
        property: "og:description",
        content:
          "Experience unparalleled craftsmanship with Tex & Turnkey Interiors. We specialize in luxury turnkey fit-outs, bespoke joinery, and high-end interior solutions.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroScroll />
      <HomeAbout />
      <Features />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <ShftHero />
        <Projects />
        <ImageAutoSlider />
        <Process />
        <ScrollExpandMedia
          mediaType="video"
          mediaSrc={cosmicJourneyVideo}
          bgImageSrc={processBg}
          title="Immersive Excellence"
          date="Turnkey Journey"
          scrollToExpand="Scroll to Experience"
          textBlend={true}
        />
        <Clients />
        <Testimonials />
        <CTABanner />
        <Footer />
      </Suspense>
    </main>
  );
}
