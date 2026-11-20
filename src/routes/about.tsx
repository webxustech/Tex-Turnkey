import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { OurSectorFlow } from "../components/landing/OurSectorFlow";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion, AnimatePresence, useInView } from "motion/react";
import {
  Hotel,
  Building2,
  Home,
  Hammer,
  Scale,
  Package,
  Factory,
  ChevronRight,
  Sparkles,
  Compass,
  Layers,
  Award,
  TrendingUp,
  Target,
  Clock,
  MapPin,
  Users
} from "lucide-react";

import { SpotlightCard } from "@/components/ui/SpotlightCard";
import HighlightCard from "@/components/ui/highlight-card";
import { InteractiveTravelCard } from "@/components/ui/3d-card";

import heroBg from "@/assets/modern_villa.png";
import imgWhoWeAre from "@/assets/about_who_we_are.png";
import imgBms from "@/assets/turnkey_frames/frame_0149.webp";
import imgControl from "@/assets/turnkey_frames/frame_0085.webp";
import websiteBg1 from "@/assets/website-background.png";



export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us, Tex & Turnkey Interiors" },
      {
        name: "description",
        content:
          "Discover Tex & Turnkey Interiors LLC: Providing complete turnkey interior design, joinery, and fit-out solutions for hospitality, commercial, and high-end residential projects.",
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

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref} className="font-display font-bold text-5xl md:text-6xl text-gold">
      {val}
      {suffix}
    </span>
  );
}

function AboutPage() {
  const [activeTab, setActiveTab] = useState(0);



  const pipeline = [
    {
      icon: Compass,
      title: "Design & Shop Drawings",
      subtitle: "Bespoke spatial engineering",
      desc: "Translating designer drafts into pixel-perfect architectural execution plans, spatial planning, and details.",
    },
    {
      icon: Scale,
      title: "Estimation & Costing",
      subtitle: "Value engineered from day one",
      desc: "Transparent bills of quantities and pricing, structurally optimized to deliver the highest luxury for your budget.",
    },
    {
      icon: Package,
      title: "Global Procurement",
      subtitle: "Premium raw materials",
      desc: "Sourcing exquisite fabrics, fine leather, selected glass, metal alloys, and solid woods from world-class suppliers.",
    },
    {
      icon: Factory,
      title: "Joinery & Manufacturing",
      subtitle: "Precision factory scale",
      desc: "Bespoke furniture, custom doors, wall paneling, and ceiling modules pre-built inside our automated Dubai factory.",
    },
    {
      icon: Hammer,
      title: "Execution & Installation",
      subtitle: "Seamless handover delivery",
      desc: "Rigorous site coordination, structural fit-out, master craftsmanship applications, and white-glove installation.",
    },
  ];

  const timeline = [
    {
      year: "2002",
      title: "Founding & Joinery Workshop",
      subtitle: "Dubai, UAE",
      desc: "Tex and Turnkey began with a dedicated team of master joiners and a simple mission: to deliver bespoke woodcraft solutions built with uncompromising craftsmanship.",
      icon: Clock,
      spotlight: "rgba(212, 175, 55, 0.12)"
    },
    {
      year: "2009",
      title: "Luxury Hospitality Scale",
      subtitle: "Bespoke hotel spaces",
      desc: "Landed our first major international five-star hospitality fit-out. We scaled operations to provide turnkey interior joinery and structural elements for high-end resorts.",
      icon: Hotel,
      spotlight: "rgba(0, 229, 255, 0.12)"
    },
    {
      year: "2017",
      title: "Automated 50,000 Sq Ft Plant",
      subtitle: "European CNC integration",
      desc: "Unveiled our state-of-the-art production plant in Dubai, introducing fully automated high-precision German and Italian computerized joinery machinery.",
      icon: Factory,
      spotlight: "rgba(212, 175, 55, 0.15)"
    },
    {
      year: "2024 & Beyond",
      title: "Integrated Systems Turnkey",
      subtitle: "Global delivery ready",
      desc: "Reaching a fully unified end-to-end framework, delivering spatial architecture, value-engineered costing, sourcing, smart tech low-voltage systems, and fit-outs globally.",
      icon: Sparkles,
      spotlight: "rgba(180, 220, 180, 0.12)"
    }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground pt-0">
      <Header />

      {/* SECTION 1: Subpage Hero Section (Flat top-bleed, with left & right spacing showing the background color) */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[52vh] md:h-[62vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
          {/* Full bleed background image inside the container */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroBg}
              alt="Tex & Turnkey Interiors interior craftsmanship"
              className="w-full h-full object-cover filter brightness-[0.70] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-black/60 z-[1]" />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-10 px-6 mt-16">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-[0.95] mb-6"
            >
              Decades of <span className="text-gold">Craftsmanship.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-6"
            >
              From bespoke joinery in Dubai to grand turnkey fit-outs worldwide, we shape spaces that inspire.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold bg-emerald-950/60 border border-gold/25 rounded-full px-5 py-2 backdrop-blur-sm shadow-md">
                <a href="/" className="text-white/80 hover:text-white transition-colors">Home</a>
                <span className="text-gold/40">•</span>
                <span className="text-white">About Us</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main comprehensive Standalone About Section Content */}
      <section id="about" className="relative py-28 md:py-36 px-6 overflow-hidden bg-background">
        {/* Background glow accents */}
        <div className="absolute top-1/6 left-1/10 w-[500px] h-[500px] rounded-full bg-[var(--gold)] opacity-[0.03] blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full bg-[var(--electric)] opacity-[0.03] blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">

          {/* Brand introduction */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24 md:mb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >

              <h2 className="font-display font-bold text-4xl md:text-6xl leading-[1.02] mb-6">
                Tex &amp; Turnkey Interiors. <br />
                <span className="text-gold">Crafted to inspire.</span>
              </h2>
              <p className="text-foreground font-semibold text-lg md:text-xl leading-relaxed mb-6 font-sans">
                To provide complete interior turnkey solutions for hospitality, commercial, and high-end residential projects.
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-sans">
                Built on decades of combined industry experience, our team delivers end-to-end services, from design, estimation, and costing to procurement, execution, and final installation. At the core of our operations is a modern, fully automated 50,000 sq ft production facility in Dubai, ensuring precision, consistency, and the ability to deliver world-class quality on every project.
              </p>

              {/* Target Sectors Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Hotel, title: "Hospitality", desc: "Five-star hotels & boutique resorts" },
                  { icon: Building2, title: "Commercial", desc: "Executive workspaces & landmarks" },
                  { icon: Home, title: "High-End Residential", desc: "Luxury villas & penthouses" },
                ].map((sector) => (
                  <SpotlightCard
                    key={sector.title}
                    className="glass rounded-xl p-5 border border-white/5 hover:border-gold/20 transition-all group flex flex-col justify-between h-full"
                    spotlightColor="rgba(212, 175, 55, 0.12)"
                  >
                    <div>
                      <sector.icon className="w-8 h-8 text-gold mb-3 group-hover:scale-105 transition-transform" />
                      <h4 className="font-display font-semibold text-sm mb-1">{sector.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed font-sans">{sector.desc}</p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 relative"
            >
              <InteractiveTravelCard
                className="aspect-[4/5] max-w-md mx-auto w-full"
                imageUrl={imgWhoWeAre}
                subtitle={null}
                title={<h4 className="font-display font-bold text-2xl text-white mt-1 mb-2">Automated Joinery</h4>}
                description={
                  <p className="text-sm text-white/80 leading-relaxed font-sans">
                    Our fully automated 50,000 sq ft Dubai production facility guarantees precision, consistency, and unmatched luxury quality on every item.
                  </p>
                }
              />
            </motion.div>
          </div>

          {/* Our Story & Custom Stats Grid */}
          <div>
            <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
              {/* Story Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6 flex"
              >
                <HighlightCard
                  subtitle={null}
                  title="Our Story"
                  description={[
                    "Founded on a passion for custom fine joinery, Tex & Turnkey Interiors LLC began with a clear structural mission: to converge space planning, value engineering, and high-precision automated manufacturing under one roof.",
                    "Over the decades, we have evolved from a specialist woodwork workshop into a major interior turnkey contractor delivering massive five-star hotel corridors, premier commercial centers, and state-of-the-art residential landmarks. Sourcing globally and producing inside Dubai, we represent the absolute pinnacle of execution velocity and craftsmanship."
                  ]}
                  icon={<Compass className="w-8 h-8 text-white" />}
                  footer={
                    <div className="flex gap-4 text-xs text-white/80 font-sans">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-gold" /> Dubai Headquartered</span>
                      <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-[#00e5ff]" /> 180+ Skilled Craftsmen</span>
                    </div>
                  }
                />
              </motion.div>

              {/* Stats Showcase Grid */}
              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                {[
                  { count: 98, suffix: ".5%", label: "Precision Rate", desc: "Computerized automated CNC joinery calibration." },
                  { count: 1200, suffix: "+", label: "Hospitality Keys", desc: "Luxury guestrooms, suites & corridors delivered." },
                  { count: 50, suffix: "k", label: "Sq Ft Factory", desc: "Automated fabrication footprint in Dubai, UAE." },
                  { count: 100, suffix: "%", label: "Client SLA", desc: "Costing & timeline goals met without compromise." },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="flex"
                  >
                    <SpotlightCard
                      className="glass rounded-2xl border border-white/10 p-6 flex flex-col justify-between w-full h-full"
                      spotlightColor="rgba(0, 229, 255, 0.08)"
                    >
                      <div>

                        <Counter to={stat.count} suffix={stat.suffix} />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-4 font-sans">{stat.desc}</p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Our End-to-End Service & Visual Gallery */}
      <section 
        id="services" 
        className="relative py-28 md:py-36 px-6 overflow-hidden bg-cover bg-center bg-no-repeat border-t border-white/5"
        style={{ backgroundImage: `url(${websiteBg1})` }}
      >
        {/* Background dark overlay */}
        <div className="absolute inset-0 bg-background/85 z-[0]" />

        {/* Background glow accents */}
        <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full bg-[var(--electric)] opacity-[0.03] blur-[150px] pointer-events-none z-[1]" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Interactive Turnkey Pipeline */}
          <div className="mb-24 md:mb-32">
            <div className="text-center max-w-2xl mx-auto mb-12">

              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight">
                The Turnkey <span className="text-gold">Pipeline</span>
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mt-3 font-sans">
                We manage the entire project life cycle internally, mitigating client risk and guaranteeing timeline precision.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Pipeline Tabs */}
              <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
                {pipeline.map((item, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={item.title}
                      onClick={() => setActiveTab(idx)}
                      className={`w-full flex items-center gap-4 text-left p-5 rounded-2xl border transition-all duration-300 ${isActive
                          ? "glass border-gold bg-white/[0.03] shadow-[var(--shadow-glow-gold)]"
                          : "border-white/5 hover:border-white/15 bg-transparent opacity-65 hover:opacity-100"
                        }`}
                    >
                      <div className={`w-10 h-10 rounded-xl grid place-items-center border ${isActive ? "bg-gold text-background border-gold" : "bg-white/5 border-white/10 text-gold"
                        }`}>
                        <item.icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <div className="flex-1">

                        <div className="font-semibold text-base mt-0.5 text-foreground">{item.title}</div>
                      </div>
                      <ChevronRight className={`w-5 h-5 text-gold/60 transition-transform ${isActive ? "translate-x-1" : ""}`} />
                    </button>
                  );
                })}
              </div>

              {/* Pipeline Tab Preview */}
              <div className="lg:col-span-7 flex items-stretch">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full flex"
                  >
                    <HighlightCard
                      titleSize="text-3xl md:text-4xl"
                      subtitle={
                        <div>
                          <div className="flex items-center gap-3 text-gold/90 mb-4">
                            <Sparkles className="w-5 h-5 animate-pulse" />
                          </div>
                          <p className="text-sm font-semibold text-gold italic">
                            {pipeline[activeTab].subtitle}
                          </p>
                        </div>
                      }
                      title={pipeline[activeTab].title}
                      description={[pipeline[activeTab].desc]}
                      icon={(() => {
                        const Icon = pipeline[activeTab].icon;
                        return <Icon className="w-8 h-8 text-white" />;
                      })()}
                      footer={
                        <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/80 font-sans">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-gold" /> Master Craftsmanship Standards
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#00e5ff]" /> Value Engineering Systems
                          </div>
                        </div>
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* SECTION 2.5: Our Sector Flow (Story Scroll) */}
      <OurSectorFlow />

      {/* SECTION 3: Our History & Our Values */}
      <section id="history" className="relative py-28 md:py-36 px-6 overflow-hidden bg-background border-t border-white/5">
        {/* Background glow accents */}
        <div className="absolute top-1/6 left-1/10 w-[500px] h-[500px] rounded-full bg-[var(--gold)] opacity-[0.03] blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          {/* Our Journey (Timeline) */}
          <div className="mb-24 md:mb-32">
            <div className="text-center max-w-2xl mx-auto mb-16">

              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight">
                Our <span className="text-gold">Journey</span>
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mt-3 font-sans">
                Built on decades of combined industry experience, tracing our growth from local woodcarving to global interior turnkey execution.
              </p>
            </div>

            {/* Timeline Grid layout for desktop, single stacked for mobile */}
            <div className="grid md:grid-cols-4 gap-6 items-stretch">
              {timeline.map((item, idx) => {
                const MilestoneIcon = item.icon;
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className="flex"
                  >
                    <SpotlightCard
                      className="glass border border-white/10 rounded-2xl p-6 flex flex-col justify-between w-full h-full hover:border-gold/30 hover:scale-[1.01] transition-all group"
                      spotlightColor={item.spotlight}
                    >
                      <div>
                        {/* Year badge */}
                        <div className="flex items-center justify-between mb-6">
                          <span className="font-display font-bold text-3xl text-gold tracking-tight">{item.year}</span>
                          <div className="w-9 h-9 rounded-lg grid place-items-center bg-white/5 border border-white/10 text-gold group-hover:scale-105 transition-transform">
                            <MilestoneIcon className="w-4 h-4" />
                          </div>
                        </div>

                        <h4 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h4>

                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-sans">{item.desc}</p>
                      </div>

                      <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/80 font-mono">
                        <span>Milestone 0{idx + 1}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Core Foundations */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-14">

              <h3 className="font-display font-bold text-3xl md:text-5xl leading-tight">
                Pillars of Our <span className="text-gold">Foundation</span>
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mt-3 font-sans">
                We stand for zero-compromise excellence, delivering exceptional craftsmanship matched with transparent engineering value.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Hammer,
                  title: "Bespoke Craftsmanship",
                  desc: "Every joinery unit, leather dressing, wall dressing, and soft furnishing is crafted to represent master art standards.",
                },
                {
                  icon: Target,
                  title: "Value Engineering",
                  desc: "We analyze pricing sheets and material details proactively to ensure design visions are realized on budget without lowering quality.",
                },
                {
                  icon: Award,
                  title: "Uncompromising Excellence",
                  desc: "Commitment to meeting client goals under strict timelines, backed by fully responsive client care.",
                },
              ].map((value, idx) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex animate-fade-in-up"
                >
                  <HighlightCard
                    title={value.title}
                    titleSize="text-xl md:text-2xl"
                    description={[value.desc]}
                    icon={<value.icon className="w-6 h-6 text-white" />}
                    footer={null}
                  />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
