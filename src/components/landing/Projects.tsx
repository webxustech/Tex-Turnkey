import { useRef, Suspense } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/lib/projectsApi";
import { MagneticButton } from "@/components/ui/MagneticButton";

import frame01 from "@/assets/turnkey_frames/frame_0001.webp";
import frame30 from "@/assets/turnkey_frames/frame_0030.webp";
import frame55 from "@/assets/turnkey_frames/frame_0060.webp";
import frame75 from "@/assets/turnkey_frames/frame_0100.webp";
import frame85 from "@/assets/turnkey_frames/frame_0150.webp";

const DEFAULT_PROJECTS = [
  {
    title: "Emerald Heights Villa",
    location: "Palm Jumeirah, Dubai",
    tag: "Residential Fit-Out",
    image: frame01,
    span: "md:col-span-2 md:row-span-2",
    slug: "",
  },
  {
    title: "Forest Lobby",
    location: "Downtown",
    tag: "Hospitality Joinery",
    image: frame30,
    span: "",
    slug: "",
  },
  {
    title: "Skyline Penthouse",
    location: "Marina Bay",
    tag: "Bespoke Furnishing",
    image: frame55,
    span: "",
    slug: "",
  },
  {
    title: "Atelier 22",
    location: "Mayfair",
    tag: "Turnkey Interior",
    image: frame75,
    span: "md:col-span-2",
    slug: "",
  },
  {
    title: "Verde Tower",
    location: "Riyadh",
    tag: "Commercial Fit-Out",
    image: frame85,
    span: "",
    slug: "",
  },
];

const SPAN_CLASSES = [
  "md:col-span-2 md:row-span-2", // 0
  "", // 1
  "", // 2
  "md:col-span-2", // 3
  "", // 4
];

function ProjectsContent({ x }: { x: any }) {
  const { data: projects } = useSuspenseQuery({
    queryKey: ["projects", "recent"],
    queryFn: fetchProjects,
    select: (rawProjects) => {
      if (!rawProjects || rawProjects.length === 0) return DEFAULT_PROJECTS;
      
      const recent = rawProjects.slice(0, 5);
      const mapped = recent.map((p, index) => {
        const capCat = p.category ? p.category.charAt(0).toUpperCase() + p.category.slice(1) : "Project";
        return {
          title: p.title,
          location: "Dubai, UAE",
          tag: capCat.includes("Fit-Out") || capCat === "Bespoke Joinery" || capCat === "Precision Factory" ? capCat : `${capCat} Fit-Out`,
          image: p.featured_image || DEFAULT_PROJECTS[index]?.image || frame01,
          span: SPAN_CLASSES[index] || "",
          slug: p.slug
        };
      });

      const combined = [...mapped];
      for (let i = combined.length; i < 5; i++) {
        combined.push(DEFAULT_PROJECTS[i]);
      }
      return combined;
    }
  });

  return (
    <motion.div
      style={{ x, willChange: "transform" }}
      className="flex flex-row gap-6 md:gap-10 px-6 md:px-12 lg:px-20 items-center h-full w-max"
    >
      {projects.map((p, i) => {
        const CardWrapper = p.slug ? Link : "a";
        const props = p.slug ? { to: "/projects/$projectSlug", params: { projectSlug: p.slug } } : { href: "#cta" };

        return (
          <div key={p.title + i} className="relative flex-shrink-0 h-[70vh] md:h-[75vh] max-h-[920px] w-[99vw] md:w-[99vw] lg:w-[77vw] xl:w-[66vw] rounded-[30px] overflow-hidden group shadow-2xl transition-all duration-500 border border-white/10 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
            <CardWrapper
              {...props as any}
              className="absolute inset-0 w-full h-full block"
            >
              <img
                src={p.image}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
                loading="lazy"
                decoding="async"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.85) 100%)",
                }}
              />
              <div className="relative h-full flex flex-col justify-between p-8 md:p-10 z-10">
                <div className="flex items-center justify-between">
                  <span className="text-white/90 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs md:text-sm tracking-[0.2em]">
                    {p.tag}
                  </span>
                  <span className="w-12 h-12 grid place-items-center rounded-full bg-white/10 backdrop-blur-md border border-white/15 group-hover:bg-gold group-hover:text-background transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-white group-hover:text-gold transition-colors duration-300">
                    {p.title}
                  </h3>
                  {p.location && (
                    <p className="text-white/70 font-sans mt-2 text-sm md:text-base tracking-wide">
                      {p.location}
                    </p>
                  )}
                </div>
              </div>
            </CardWrapper>
          </div>
        );
      })}
      
      {/* CTA Card */}
      <div className="relative flex-shrink-0 h-[70vh] md:h-[75vh] max-h-[920px] w-[50vw] md:w-[35vw] lg:w-[25vw] xl:w-[20vw] rounded-[30px] overflow-hidden group shadow-2xl transition-all duration-500 border border-white/10 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] bg-[#0f0f0f]">
        <MagneticButton strength={15} className="absolute inset-0 w-full h-full">
          <Link
            to="/projects"
            className="w-full h-full flex flex-col items-center justify-center gap-6 p-6"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-white flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
              <ArrowRight className="w-10 h-10 md:w-12 md:h-12 text-white group-hover:text-gold transition-colors duration-300" strokeWidth={3} />
            </div>
            <div className="text-center">
              <span className="font-display font-bold text-2xl md:text-3xl text-white tracking-widest uppercase leading-tight group-hover:text-gold transition-colors duration-300 block">
                View<br/>More<br/>Projects
              </span>
            </div>
          </Link>
        </MagneticButton>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const xPercent = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const xVw = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const x = useMotionTemplate`calc(${xPercent}% + ${xVw}vw)`;

  return (
    <section ref={containerRef} id="projects" className="relative bg-background" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">
        {/* Top blending gradient to blend with previous section */}
        <div className="absolute top-0 left-0 right-0 h-24 md:h-32 pointer-events-none z-20 bg-gradient-to-b from-background to-transparent" />

        {/* Section Header */}
        <div className="w-full px-6 md:px-12 lg:px-20 pt-20 md:pt-24 z-10 flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h2 className="font-display font-bold text-4xl md:text-6xl leading-[1.1]">
              Spaces We've <span className="text-gold">Transformed.</span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal scroll container */}
        <div className="flex-1 w-full relative min-h-0 flex flex-col justify-center pt-0 pb-12 md:pt-12 md:pb-16 overflow-hidden">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-white animate-pulse tracking-[0.2em]">Loading Projects...</span>
            </div>
          }>
            <ProjectsContent x={x} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
