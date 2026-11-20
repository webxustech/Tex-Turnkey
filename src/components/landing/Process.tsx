import { useState } from "react";
import { motion } from "motion/react";
import { Compass, Scale, Factory, Sparkles, ChevronRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

// Import bespoke process visual assets
import imgDiscovery from "@/assets/process_discovery.png";
import imgSourcing from "@/assets/process_sourcing.png";
import imgFabrication from "@/assets/process_fabrication.png";
import imgHandover from "@/assets/process_handover.png";
import websiteBg2 from "@/assets/website-background-2.png";

export function Process() {
  const steps = [
    {
      phase: "01",
      title: "Discovery & Space Strategy",
      tagline: "Discovery & Shop Drawings",
      icon: Compass,
      image: imgDiscovery,
      action: "We audit your architectural drafts and spatial layout meticulously",
      result: "you experience zero construction surprises or spacing errors on-site",
      desc: "Our spatial engineers convert designer briefs into pixel-perfect architectural execution drafts, planning heights, structural coordinates, and shop drawings before breaking ground.",
      spotlight: "rgba(212, 175, 55, 0.12)",
    },
    {
      phase: "02",
      title: "Value Engineering & Sourcing",
      tagline: "Estimation & Cost Sourcing",
      icon: Scale,
      image: imgSourcing,
      action: "We optimize material specifications and spatially analyze price sheets",
      result: "you secure premium high-end aesthetics strictly within budget limits",
      desc: "Our procurement team leverages global connections to source fine marble, leather, metal alloys, and solid wood, providing fully transparent bills of quantities optimized for value.",
      spotlight: "rgba(0, 229, 255, 0.12)",
    },
    {
      phase: "03",
      title: "Automated Joinery Fabrication",
      tagline: "High-Precision Manufacturing",
      icon: Factory,
      image: imgFabrication,
      action: "We build custom paneling, doors, and framing inside our 50k sq ft Dubai factory",
      result: "you obtain unmatched structural durability and flawless calibrations",
      desc: "Integrating state-of-the-art German and Italian CNC milling machinery, we fabricate custom furniture and woodcraft pre-calibrated to a 98.5% precision rate for seamless assembly.",
      spotlight: "rgba(212, 175, 55, 0.15)",
    },
    {
      phase: "04",
      title: "White-Glove Site Handover",
      tagline: "Fit-out, Setup & Reveal",
      icon: Sparkles,
      image: imgHandover,
      action: "We coordinate rigorous fit-out installations and deep white-glove styling",
      result: "you effortlessly step into a flawless, custom-tailored environment",
      desc: "Our master builders manage site access, safety calibrations, MEP systems integration, and finish detailing, culminating in a pristine ready-to-live reveal.",
      spotlight: "rgba(16, 185, 129, 0.12)",
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section 
      id="process" 
      className="relative bg-background border-t border-white/5 pb-24 md:pb-40 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${websiteBg2})` }}
    >
      {/* Background overlay for text readability */}
      <div className="absolute inset-0 bg-background/85 z-0" />

      {/* Dynamic Backlit ambient glows (Wrapped to prevent breaking sticky) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[var(--gold)]/5 blur-[160px]" />
        <div className="absolute bottom-1/4 left-1/10 w-[500px] h-[500px] rounded-full bg-[var(--electric)]/5 blur-[140px]" />
      </div>

      <div className="flex flex-col md:flex-row w-full relative max-w-[1600px] mx-auto">
        
        {/* Left Column (Sticky) */}
        <div className="w-full md:w-1/2 lg:w-1/2 relative z-20 pointer-events-none md:pointer-events-auto">
          <div className="sticky top-0 flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-28 pb-4 md:py-0 md:h-screen pointer-events-auto">
            {/* Title */}
            <motion.h2 
              className="font-display font-bold text-6xl md:text-7xl lg:text-[7.5rem] leading-[1.05] tracking-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our <br className="hidden md:block" /> <span className="text-gold">Process</span>
            </motion.h2>

            {/* Horizontal Line */}
            <div className="w-full max-w-[280px] lg:max-w-[380px] h-[1px] bg-white/20 mb-12" />

            {/* Descriptions Wrapper */}
            <div className="relative h-[280px] sm:h-[220px] w-full">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.phase}
                  className="absolute inset-0 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: activeIndex === idx ? 1 : 0, 
                    y: activeIndex === idx ? 0 : 20,
                    pointerEvents: activeIndex === idx ? "auto" : "none" 
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="uppercase text-[10px] text-gold font-bold tracking-widest mb-4 block">
                    {step.title}
                  </span>
                  <p className="text-lg md:text-xl font-semibold text-foreground/90 font-sans leading-relaxed tracking-tight mb-4">
                    {step.action} <span className="text-gold font-bold">so {step.result}</span>.
                  </p>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (Scrolling Stack) */}
        <div className="w-full md:w-1/2 lg:w-1/2 relative z-10 flex flex-col pb-0 px-6 md:px-12 lg:pr-32 pt-2 md:pt-0">
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={step.phase}
                className="sticky w-full h-[70vh] rounded-[24px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.5)] border border-white/10"
                style={{ top: `${15 + idx * 5}vh` }}
                onViewportEnter={() => setActiveIndex(idx)}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {/* Image */}
                <img
                  src={step.image}
                  alt={step.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                
                {/* Overlay gradient for text readability */}
                <div className="absolute top-0 left-0 w-full h-[150px] bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
                
                {/* Step Header inside card */}
                <div className="absolute top-0 left-0 w-full p-6 md:p-10">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-wide shadow-black drop-shadow-md">
                    {step.phase} — {step.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
          
          {/* Spacer to provide scrolling runway for the final card to stick */}
          <div className="w-full h-[60vh] md:h-[80vh] shrink-0" />
        </div>

      </div>
    </section>
  );
}
