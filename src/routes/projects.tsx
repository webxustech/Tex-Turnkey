import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion } from "motion/react";
import { useState } from "react";
import { STATIC_PROJECTS } from "@/data/projects";
import { ArrowUpRight, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import premium assets
import heroBg from "@/assets/process_discovery.png";
import imgExcellence from "@/assets/projects_joinery_excellence.png";
import websiteBg2 from "@/assets/website-background-2.png";

export const Route = createFileRoute("/projects")({
  component: OurProjectsPage,
  head: () => ({
    meta: [
      { title: "Our Portfolio | Luxury Interior Fit-Outs | Tex & Turnkey" },
      {
        name: "description",
        content:
          "Explore the landmark turnkey interior projects, high-end residential fit-outs, luxury hospitality woodwork, and commercial spaces executed globally by Tex & Turnkey Interiors LLC.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
});

interface StaggeredCard {
  title: string;
  category: string;
  image: string;
  slug?: string;
}

const categories = ["All", "Hospitality", "Residential", "Commercial", "Bespoke Joinery"];

const INITIAL_PROJECTS: StaggeredCard[] = STATIC_PROJECTS.filter((p) => p.status === "published").map((p) => {
  const capCat = p.category.charAt(0).toUpperCase() + p.category.slice(1);
  return {
    title: p.title,
    category:
      capCat.includes("Fit-Out") || capCat === "Bespoke Joinery" || capCat === "Precision Factory"
        ? capCat
        : `${capCat} Fit-Out`,
    image: p.featured_image,
    slug: p.slug,
  };
});

function OurProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const projects = INITIAL_PROJECTS;

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category.toLowerCase().includes(activeCategory.toLowerCase()) || p.title.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <main className="min-h-screen bg-[#0a0f0d] text-foreground pt-0 selection:bg-gold/30 selection:text-white">
      <Header />

      {/* SECTION 1: Cinematic Hero Section */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[55vh] md:h-[65vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-2xl">
          {/* Full bleed background image inside the container */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="Tex & Turnkey Interiors premium architecture fit-out"
              className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.1] scale-105 animate-[slowPan_20s_ease-in-out_infinite_alternate]"
            />
            {/* Standard dark overlay */}
            <div className="absolute inset-0 bg-black/60 z-[1]" />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-10 px-6 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center mb-6"
            >
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gold bg-black/40 border border-gold/20 rounded-full px-6 py-2 backdrop-blur-md shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Portfolio</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tight mb-6 drop-shadow-2xl"
            >
              Masterworks <br />
              <span className="text-gold">In Reality.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light"
            >
              Discover our masterfully executed portfolio across luxury hospitality, corporate workspaces, and ultra-high-end residences globally.
            </motion.p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Aesthetic Bento Grid Layout */}
      <section className="py-24 md:py-32 px-6 bg-[#0a0f0d] relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Interactive Filtering Tabs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-3 mb-20"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-500 border ${
                    isActive 
                      ? "bg-gold/10 border-gold/40 text-gold shadow-[0_0_20px_rgba(212,175,55,0.15)] scale-105" 
                      : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </motion.div>

          {/* Luxury Asymmetrical Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start pb-32">
            {filteredProjects.map((p, idx) => {
              // Dynamic spanning logic for 12-column grid to create a high-fashion editorial layout
              let spanClass = "md:col-span-6"; // fallback
              if (idx % 4 === 0) spanClass = "md:col-span-8";
              else if (idx % 4 === 1) spanClass = "md:col-span-4";
              else if (idx % 4 === 2) spanClass = "md:col-span-5";
              else if (idx % 4 === 3) spanClass = "md:col-span-7";

              const heightClass = "h-[450px] md:h-[600px]";

              const cardContent = (
                <>
                  {/* Background Image */}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[2000ms] ease-out filter brightness-[0.85] group-hover:brightness-100"
                    loading="lazy"
                  />

                  {/* Deep Rich Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent to-60% z-[1] opacity-90 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Top Right Category Badge */}
                  <div className="absolute top-6 right-6 z-10 overflow-hidden rounded-full">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] text-gold bg-black/50 backdrop-blur-md px-4 py-1.5 border border-white/10 translate-y-[-100%] group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      {p.category}
                    </span>
                  </div>

                  {/* Graphic Project Title Overlay */}
                  <div className="absolute bottom-10 left-10 right-10 z-10 flex flex-col items-start transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                    <div className="flex items-center gap-3 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      <div className="h-[1px] w-8 bg-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                        {p.category}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1] transition-colors duration-500 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                      {p.title}
                    </h3>
                  </div>

                  {/* Micro-interaction hover arrow icon */}
                  <div className="absolute top-8 left-8 z-10 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 ease-out">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-2xl group-hover:bg-gold group-hover:border-gold group-hover:text-black transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </>
              );

              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: (idx % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`${spanClass} group relative w-full ${heightClass} rounded-[2rem] overflow-hidden bg-black border border-white/5 hover:border-gold/30 transition-all duration-700`}
                >
                  {p.slug ? (
                    <Link to="/projects/$projectSlug" params={{ projectSlug: p.slug }} className="block w-full h-full">
                      {cardContent}
                    </Link>
                  ) : (
                    <div className="w-full h-full">
                      {cardContent}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 3: High-Contrast Luxury Excellence Showcase */}
      <section 
        className="py-32 md:py-40 px-6 relative z-10 overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${websiteBg2})` }}
      >
        <div className="absolute inset-0 bg-[#0a0f0d]/90 z-[0]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none z-[1]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
            
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/2 space-y-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-[0.2em] text-white/70">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>Excellence Delivered</span>
              </div>

              <h2 className="font-display font-extrabold text-5xl md:text-6xl leading-[1.1] tracking-tight text-white">
                Bespoke Joinery <br />
                <span className="text-gold">Without Limits.</span>
              </h2>

              <p className="text-white/50 text-lg leading-relaxed font-light">
                Whether it is crafting zero-tolerance fire-rated wood panels, curved architectural metal accents, or integrated automated environments, our in-house engineering and manufacturing ecosystem delivers complete peace of mind.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm flex flex-col relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="font-display font-bold text-4xl text-gold mb-2">50K+</span>
                  <span className="text-xs uppercase tracking-[0.1em] font-bold text-white/40">Sq Ft Dubai Factory</span>
                </div>
                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm flex flex-col relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="font-display font-bold text-4xl text-gold mb-2">100%</span>
                  <span className="text-xs uppercase tracking-[0.1em] font-bold text-white/40">In-House Production</span>
                </div>
              </div>

              <div className="pt-8">
                <Button variant="outline" size="lg" asChild className="group border-gold/30 text-gold hover:bg-gold hover:text-black rounded-full px-8 h-14 uppercase tracking-widest text-xs font-bold transition-all duration-300">
                  <a href="#cta">
                    <span>Book Portfolio Consultation</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform ml-3" />
                  </a>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-1/2 relative"
            >
              {/* Overlay Glass Box with Spotlight highlight */}
              <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
                <img
                  src={imgExcellence}
                  alt="Spotlight Joinery Precision"
                  className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[2000ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-[1]" />
                
                {/* Float Badge */}
                <div className="absolute bottom-8 left-8 right-8 z-10 bg-black/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Active Handover</p>
                  </div>
                  <p className="text-lg font-bold text-white leading-snug tracking-wide">Elite Palm Jumeirah Estate, 100% Turnkey Solutions</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
