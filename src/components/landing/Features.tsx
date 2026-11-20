import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "motion/react";
import { LinkButton } from "@/components/ui/button";
import { TravelCard } from "@/components/ui/card-7";
import {
  Lightbulb,
  Cpu,
  Wind,
  Home,
  LayoutDashboard,
  ShieldCheck,
  Palette,
  ArrowUpRight,
  Hammer,
  Sofa,
  Compass,
  Brush,
  Layers,
} from "lucide-react";
import imgWindows from "@/assets/service_windows.png";
import imgDesign from "@/assets/service_design.png";
import imgJoinery from "@/assets/service_joinery.png";
import imgLeather from "@/assets/service_leather.png";
import imgFurnishings from "@/assets/service_furnishings.png";
import imgFurniture from "@/assets/service_furniture.png";
import imgWall from "@/assets/service_wall.png";
import imgArtistic from "@/assets/service_artistic.png";
import imgSmart from "@/assets/service_smart.png";


const features = [
  {
    icon: Wind,
    title: "Window Systems",
    desc: "Premium architectural and low-emissivity window systems designed for thermal efficiency, luxury aesthetics, and acoustic excellence.",
    image: imgWindows,
  },
  {
    icon: Compass,
    title: "Design Solutions",
    desc: "Full-scale interior spatial planning, detailed execution shop drawings, and value engineering tailored to bring architect drafts to life.",
    image: imgDesign,
  },
  {
    icon: Hammer,
    title: "Fit-Out and Joinery",
    desc: "Exquisite customized woodworks, false ceilings, and structural fit-outs manufactured inside our automated 50,000 sq ft production facility.",
    image: imgJoinery,
  },
  {
    icon: Layers,
    title: "Fabric & Leather",
    desc: "Bespoke leathercrafting, padded panels, and custom-tailored luxury fabric cladding for walls, columns, and interior features.",
    image: imgLeather,
  },
  {
    icon: Sofa,
    title: "Soft Furnishings",
    desc: "Premium curtains, drapery, custom cushions, luxury carpets, and acoustic wall panels tailored to soften and elevate spaces.",
    image: imgFurnishings,
  },
  {
    icon: Sofa,
    title: "Furniture",
    desc: "Custom-built loose and fixed premium furniture designed, value-engineered, and manufactured to match strict brand specifications.",
    image: imgFurniture,
  },
  {
    icon: LayoutDashboard,
    title: "Wall Dressing",
    desc: "Bespoke wood paneling, designer wallpapers, textured partitions, and modern architectural wall claddings.",
    image: imgWall,
  },
  {
    icon: Brush,
    title: "Artistic Finishes",
    desc: "High-end decorative plastering, micro-cementing, metal paint textures, and specialized mock-up wall executions.",
    image: imgArtistic,
  },
  {
    icon: Cpu,
    title: "Smart Home Technology",
    desc: "Sleek low-voltage integration, circadian lighting setups, automated blinds, and smart controls tailored for high-end projects.",
    image: imgSmart,
  },
];

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the scroll progress of the entire stack container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth, reliable native interpolation for horizontal scrolling
  const xPercent = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const xVw = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const x = useMotionTemplate`calc(${xPercent}% + ${xVw}vw)`;

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative bg-background"
      style={{ height: "600vh" }}
    >
      <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">
        {/* Top blending gradient to blend with Hero section */}
        <div className="absolute top-0 left-0 right-0 h-24 md:h-32 pointer-events-none z-20 bg-gradient-to-b from-background to-transparent" />

        {/* Section Header - Natural layout, no absolute positioning so cards never overlap */}
        <div className="w-full px-6 md:px-12 lg:px-20 pt-24 md:pt-24 z-10 flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h2 className="font-display font-bold text-4xl md:text-6xl leading-[1.1]">
              Complete <span className="text-gold">Turnkey Services.</span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal scroll container - Takes remaining flex space */}
        <div className="flex-1 w-full relative min-h-0 flex flex-col justify-center pt-0 pb-8 md:pt-8 md:pb-12 overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex flex-row gap-6 md:gap-10 px-6 md:px-12 lg:px-20 items-center h-full w-max"
          >
            {features.map((feature, i) => (
              <TravelCard 
                key={feature.title} 
                imageUrl={feature.image}
                imageAlt={feature.title}
                title={feature.title}
                overview={feature.desc}
                logo={<feature.icon className="h-6 w-6" strokeWidth={1.5} />}
                href={`/services/${feature.title.toLowerCase().replace(' & ', '-and-').replace(/ /g, '-')}`}
                index={i}
                total={features.length}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
