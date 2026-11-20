import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion, useInView } from "motion/react";
import {
  Wind,
  Compass,
  Hammer,
  Layers,
  Sofa,
  LayoutDashboard,
  Brush,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroBg from "@/assets/gallary-images/17 2.jpeg";
import imgWindows from "@/assets/service_windows.png";
import imgDesign from "@/assets/service_design.png";
import imgJoinery from "@/assets/service_joinery.png";
import imgLeather from "@/assets/service_leather.png";
import imgFurnishings from "@/assets/service_furnishings.png";
import imgFurniture from "@/assets/service_furniture.png";
import imgWall from "@/assets/service_wall.png";
import imgArtistic from "@/assets/service_artistic.png";
import imgSmart from "@/assets/service_smart.png";
import websiteBg2 from "@/assets/website-background-2.png";


// Sourced client logos for bottom stats marquee
import vidaLogo from "@/assets/Our Client Logo/vida-new-logo.jpg";
import fairmontLogo from "@/assets/Our Client Logo/fairmont-new-logo.jpg";
import movenpickLogo from "@/assets/Our Client Logo/movenpick.png";
import jumeirahLogo from "@/assets/Our Client Logo/jumeriah-new-logo.png";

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
    <span ref={ref} className="font-display font-bold text-gold">
      {val}
      {suffix}
    </span>
  );
}

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Our Services, Tex & Turnkey Interiors" },
      {
        name: "description",
        content:
          "Explore the complete turnkey interior design, fit-out, joinery, and smart technology services offered by Tex and Turnkey Interiors LLC.",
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

const servicesList = [
  {
    slug: "window-systems",
    icon: Wind,
    title: "Window Systems",
    subtitle: "High-performance architectural glass",
    desc: "Acoustically insulated and thermally optimized low-emissivity window systems designed to frame breathtaking views in luxury hospitality and residential spaces.",
    bullets: ["Thermal Performance", "Acoustic Insulation", "Minimalist Frames"],
    image: imgWindows,
    ctaText: "Inquire Window Systems",
    spotlight: "rgba(0, 229, 255, 0.12)",
  },
  {
    slug: "design-solutions",
    icon: Compass,
    title: "Design Solutions",
    subtitle: "Spatial architecture & engineering",
    desc: "Translating designer drafts into pixel-perfect architectural execution plans, spatial planning, detailed shop drawings, and rigorous structural drafting.",
    bullets: ["Spatial Layouts", "Execution Shop Drawings", "Value Engineering"],
    image: imgDesign,
    ctaText: "Request Design Brief",
    spotlight: "rgba(212, 175, 55, 0.12)",
  },
  {
    slug: "fit-out-and-joinery",
    icon: Hammer,
    title: "Fit-Out and Joinery",
    subtitle: "Automated precision timbercraft",
    desc: "Masterful interior fit-outs and custom carpentry manufactured inside our automated 50,000 sq ft production facility, ensuring flawless detail and execution speed.",
    bullets: ["Bespoke Carpentry", "Dubai Manufacturing", "European CNC Precision"],
    image: imgJoinery,
    ctaText: "Request Joinery Specs",
    spotlight: "rgba(212, 175, 55, 0.25)",
  },
  {
    slug: "fabric-and-leather",
    icon: Layers,
    title: "Fabric & Leather",
    subtitle: "Premium architectural surfaces",
    desc: "Exquisite in-house leathercrafting, padded acoustics, and custom-tailored luxury fabric cladding for heavy commercial doors, accent walls, and bespoke features.",
    bullets: ["Custom Leather Cladding", "Acoustic Wall Panels", "Luxury Textiles"],
    image: imgLeather,
    ctaText: "View Material Board",
    spotlight: "rgba(180, 220, 180, 0.12)",
  },
  {
    slug: "soft-furnishings",
    icon: Sofa,
    title: "Soft Furnishings",
    subtitle: "Textures of comfort",
    desc: "Luxury carpets, custom drapery, motorized curtains, bespoke cushions, and specialized upholstery curated to bring sophisticated tactile warmth.",
    bullets: ["Motorized Drapery", "Bespoke Carpets", "Premium Upholstery"],
    image: imgFurnishings,
    ctaText: "Inquire Furnishings",
    spotlight: "rgba(0, 229, 255, 0.10)",
  },
  {
    slug: "furniture",
    icon: Sofa,
    title: "Furniture",
    subtitle: "Loose & fixed luxury contract items",
    desc: "Custom-made luxury furniture engineered, manufactured, and value-optimized to match strict hotel standards and high-end residential footprints.",
    bullets: ["Luxury Contract Furniture", "Loose & Fixed Seating", "Value-Engineered Builds"],
    image: imgFurniture,
    ctaText: "Request Furniture Catalog",
    spotlight: "rgba(212, 175, 55, 0.12)",
  },
  {
    slug: "wall-dressing",
    icon: LayoutDashboard,
    title: "Wall Dressing",
    subtitle: "Vertical architectural statements",
    desc: "Sophisticated wood veneer paneling, bespoke designer wallpapers, fabric-wrapped acoustic partitions, and high-end room dividers.",
    bullets: ["Wood Veneer Paneling", "Acoustic Partitions", "Premium Wallpapers"],
    image: imgWall,
    ctaText: "Explore Wall Coverings",
    spotlight: "rgba(180, 220, 180, 0.12)",
  },
  {
    slug: "artistic-finishes",
    icon: Brush,
    title: "Artistic Finishes",
    subtitle: "Decorative micro-cementing & plastering",
    desc: "Exquisite decorative plastering, custom metallic paint texturing, micro-cementing, and bespoke artistic mock-ups handled by specialized in-house craftsmen.",
    bullets: ["Decorative Plastering", "Micro-Cement Finishes", "Custom Paint Textures"],
    image: imgArtistic,
    ctaText: "Inquire Art Finishes",
    spotlight: "rgba(212, 175, 55, 0.15)",
  },
  {
    slug: "smart-home-technology",
    icon: Cpu,
    title: "Smart Home Technology",
    subtitle: "Intelligent low-voltage integrations",
    desc: "Sleek environmental automation, circadian light scheduling, automated window systems, and integrated climate controls coordinated seamlessly.",
    bullets: ["Circadian Lighting", "Low-Voltage Infrastructure", "Climate Automation"],
    image: imgSmart,
    ctaText: "Request Smart Tech Proposal",
    spotlight: "rgba(0, 229, 255, 0.12)",
  },
];

const iconMap: Record<string, any> = {
  Wind: Wind,
  Compass: Compass,
  Hammer: Hammer,
  Layers: Layers,
  Sofa: Sofa,
  LayoutDashboard: LayoutDashboard,
  Brush: Brush,
  Cpu: Cpu,
};

function ServicesPage() {
  const services = servicesList;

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
              className="font-display font-bold text-5xl md:text-7xl text-white leading-[0.95] mb-6"
            >
              Services
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold bg-emerald-950/60 border border-gold/25 rounded-full px-5 py-2 backdrop-blur-sm shadow-md">
                <a href="/" className="text-white/60 hover:text-white transition-colors">Home</a>
                <span className="text-gold/40">•</span>
                <span className="text-white">Services</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: "Our Services" Headline & Widescreen Grid (Crisp solid dark green background) */}
      <section className="py-24 md:py-32 px-6 bg-[#0f1715] relative z-10 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          {/* Header pill & main titles matching the reference image layout */}
          <div className="text-center max-w-3xl mx-auto mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-5 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] md:text-xs text-white/90 mb-6 font-semibold"
            >
              Our Services
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="font-display font-bold text-3xl md:text-5xl leading-tight text-white mb-6"
            >
              Unlock Interior <span className="text-gold">Perfection.</span> <br />
              With Turnkey Choices
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl mx-auto"
            >
              Achieve interior distinction by making informed, value-engineered decisions that empower you to deliver world-class quality and secure your project schedule.
            </motion.p>
          </div>

          {/* Cards Grid - 3 Column Layout, matching reference image card structure */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch">
            {services.map((service, idx) => {
              // Asymmetrical Featured Card (matches idx=2: "Fit-Out and Joinery")
              const isFeatured = idx === 2;
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <SpotlightCard
                    className={`rounded-[2.5rem] border p-6 md:p-8 flex flex-col justify-between w-full hover:scale-[1.01] hover:-translate-y-1 transition-all duration-500 group min-h-[520px] ${
                      isFeatured
                        ? "bg-gradient-to-br from-[#0c2c22] to-[#124234] border-gold/45 text-white shadow-[0_20px_45px_-12px_rgba(212,175,55,0.18)]"
                        : "bg-[#182622] border-white/5 hover:border-gold/20 text-white shadow-lg"
                    }`}
                    spotlightColor={isFeatured ? "rgba(212, 175, 55, 0.22)" : service.spotlight}
                  >
                    {/* Top Content: Icon, Title & Description */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-5">
                        <div className={`p-3.5 rounded-2xl ${isFeatured ? "bg-white/10 text-gold" : "bg-white/5 text-gold/80"}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        {isFeatured && (
                          <span className="text-[9px] bg-gold text-background px-3.5 py-1 rounded-full font-bold uppercase tracking-widest shadow-md">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className={`font-display font-bold text-2xl leading-tight mb-3.5 ${isFeatured ? "text-gold" : "text-white"}`}>
                        {service.title}
                      </h3>
                      <p className="text-xs md:text-sm leading-relaxed text-white/70 line-clamp-4">
                        {service.desc}
                      </p>
                    </div>

                    {/* Bottom Content: Image Wrapper (no overflow-hidden) & Sibling CTA Button overlapping its bottom-right corner */}
                    <div className="relative w-full mt-auto">
                      {/* Rounded Image Container */}
                      <div className="rounded-[1.8rem] overflow-hidden aspect-[4/3] w-full">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-[1400ms] ease-out"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/15 pointer-events-none" />
                      </div>

                      {/* Small circular icon button overlapping the image bottom-right */}
                      <Link
                        to="/services/$serviceId"
                        params={{ serviceId: service.slug }}
                        className={`absolute bottom-3.5 right-3.5 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 pointer-events-auto z-10 ${
                          isFeatured
                            ? "bg-white text-emerald-950 hover:bg-white/95"
                            : "gold-gradient text-background shadow-[0_4px_14px_rgba(212,175,55,0.25)] hover:shadow-[var(--shadow-glow-gold)]"
                        }`}
                        title={service.ctaText}
                      >
                        <ArrowUpRight className="w-5 h-5 font-bold" strokeWidth={2.4} />
                      </Link>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Turnkey World Map & Custom Grid Stats (Perfect visual alignment with reference map & bar layout) */}
      <section 
        className="py-24 md:py-32 px-6 relative z-10 border-b border-white/5 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${websiteBg2})` }}
      >
        {/* Dark overlay to ensure the background remains readable */}
        <div className="absolute inset-0 bg-[#0a100f]/85 z-[0]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight text-white mb-4">
              International turnkey <br />
              <span className="text-gold">interior projects.</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              Our master joinery craftsmanship and value engineering frameworks transcend borders, delivering exquisite fit-out results from Dubai to global destinations.
            </p>
          </div>

          {/* Golden-sage vector map showcase - Organic and premium high-fidelity outline */}
          <div className="relative w-full max-w-4xl mx-auto mb-24 border-2 border-white/10 bg-[#040c0a]/85 p-4 shadow-[0_0_50px_rgba(0,0,0,0.85)] rounded-none overflow-hidden">
            <svg
              viewBox="0 0 1000 480"
              className="w-full h-auto text-white select-none"
              fill="none"
            >
              <defs>
                {/* Cartographic Blueprint Grid Pattern */}
                <pattern id="cartography-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.025)" strokeWidth="1" />
                  <path d="M 200 0 L 0 0 0 200" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.2" />
                </pattern>
              </defs>

              {/* Technical Blueprint Grid Background */}
              <rect x="25" y="25" width="950" height="430" fill="url(#cartography-grid)" />

              {/* Double Border Frame for Map (Blueprint Style - Completely Square) */}
              <rect x="5" y="5" width="990" height="470" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
              <rect x="25" y="25" width="950" height="430" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1.2" />

              {/* Latitude & Longitude Coordinate Marks & Grid Ticks */}
              {/* Horizontal Ticks (Top & Bottom) */}
              {[100, 200, 300, 425, 550, 700, 850].map((x) => (
                <g key={`h-tick-${x}`}>
                  <line x1={x} y1="20" x2={x} y2="25" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
                  <line x1={x} y1="455" x2={x} y2="460" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
                </g>
              ))}
              {/* Vertical Ticks (Left & Right) */}
              {[100, 200, 300, 400].map((y) => (
                <g key={`v-tick-${y}`}>
                  <line x1="20" y1={y} x2="25" y2={y} stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
                  <line x1="975" y1={y} x2="980" y2={y} stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1" />
                </g>
              ))}

              {/* Latitude & Longitude Degree Labels */}
              {/* Top Row Labels */}
              <text x="100" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">150°W</text>
              <text x="200" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">100°W</text>
              <text x="300" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">50°W</text>
              <text x="425" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/60 font-bold tracking-tighter">0° MERIDIAN</text>
              <text x="550" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">50°E</text>
              <text x="700" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">100°E</text>
              <text x="850" y="16" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">150°E</text>

              {/* Bottom Row Labels */}
              <text x="100" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">150°W</text>
              <text x="200" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">100°W</text>
              <text x="300" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">50°W</text>
              <text x="425" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/60 font-bold tracking-tighter">0° MERIDIAN</text>
              <text x="550" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">50°E</text>
              <text x="700" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">100°E</text>
              <text x="850" y="468" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">150°E</text>

              {/* Left Column Labels */}
              <text x="13" y="103" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">60°N</text>
              <text x="13" y="203" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">30°N</text>
              <text x="13" y="303" textAnchor="middle" className="font-mono text-[8px] fill-white/60 font-bold tracking-tighter">0° EQ</text>
              <text x="13" y="403" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">30°S</text>

              {/* Right Column Labels */}
              <text x="987" y="103" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">60°N</text>
              <text x="987" y="203" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">30°N</text>
              <text x="987" y="303" textAnchor="middle" className="font-mono text-[8px] fill-white/60 font-bold tracking-tighter">0° EQ</text>
              <text x="987" y="403" textAnchor="middle" className="font-mono text-[8px] fill-white/40 tracking-tighter">30°S</text>

              {/* Accurate and proportional continent outlines - styled with unified, sharp cartography lines */}
              {/* North America */}
              <path 
                d="M 50,85 L 60,65 L 75,55 L 90,52 L 105,48 L 120,40 L 135,35 L 145,32 L 155,38 L 175,40 L 180,48 L 195,50 L 205,58 L 210,65 L 218,60 L 225,52 L 235,55 L 245,62 L 255,70 L 262,80 L 268,75 L 278,65 L 285,75 L 280,85 L 272,90 L 265,92 L 258,100 L 252,110 L 248,122 L 242,125 L 246,135 L 244,145 L 240,155 L 235,165 L 228,172 L 225,182 L 218,190 L 210,195 L 205,198 L 208,185 L 204,175 L 198,168 L 195,160 L 188,155 L 182,148 L 175,145 L 168,142 L 160,138 L 150,135 L 142,130 L 132,128 L 122,126 L 112,128 L 102,130 L 92,128 L 82,125 L 72,120 L 62,110 L 55,100 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Greenland */}
              <path 
                d="M 270,30 L 280,31 L 290,32 L 298,34 L 305,40 L 306,48 L 302,58 L 295,68 L 288,78 L 280,82 L 272,85 L 265,82 L 258,78 L 252,72 L 248,65 L 252,55 L 260,45 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* South America */}
              <path 
                d="M 180,270 L 190,272 L 198,278 L 205,285 L 212,295 L 218,305 L 225,315 L 232,325 L 238,335 L 242,345 L 245,355 L 248,368 L 248,380 L 245,392 L 240,405 L 235,418 L 228,430 L 220,442 L 212,450 L 205,458 L 198,462 L 192,460 L 188,452 L 185,442 L 182,430 L 180,418 L 178,405 L 175,392 L 172,380 L 168,368 L 165,355 L 160,342 L 155,330 L 152,318 L 152,308 L 155,298 L 162,288 L 170,278 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Africa */}
              <path 
                d="M 450,215 L 465,210 L 480,206 L 495,202 L 510,205 L 522,210 L 532,218 L 542,228 L 548,238 L 552,248 L 555,258 L 556,268 L 560,278 L 568,288 L 575,298 L 578,308 L 580,318 L 581,328 L 582,338 L 580,348 L 575,358 L 570,368 L 565,378 L 558,388 L 550,398 L 542,408 L 535,418 L 528,428 L 520,438 L 512,448 L 505,455 L 498,458 L 492,455 L 488,448 L 485,438 L 485,428 L 484,418 L 482,408 L 478,398 L 472,388 L 465,378 L 458,368 L 450,358 L 442,348 L 435,338 L 430,328 L 425,318 L 420,308 L 416,298 L 414,288 L 413,278 L 413,268 L 414,258 L 416,248 L 420,238 L 426,230 L 435,222 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Europe & Asia (Eurasia) */}
              <path 
                d="M 425,125 L 435,115 L 445,108 L 455,102 L 465,98 L 475,95 L 485,92 L 495,90 L 505,88 L 515,86 L 525,85 L 535,86 L 545,88 L 555,90 L 565,92 L 575,90 L 585,88 L 595,86 L 605,84 L 615,82 L 625,80 L 635,78 L 645,76 L 655,75 L 665,76 L 675,78 L 685,76 L 695,75 L 705,74 L 715,75 L 725,78 L 735,80 L 745,84 L 755,88 L 765,94 L 775,102 L 782,110 L 790,118 L 798,126 L 806,134 L 814,142 L 822,148 L 830,155 L 838,162 L 844,170 L 848,178 L 850,188 L 850,198 L 848,208 L 844,218 L 838,228 L 832,238 L 825,248 L 818,258 L 810,268 L 802,278 L 794,288 L 786,298 L 778,308 L 770,318 L 762,328 L 754,338 L 746,346 L 738,348 L 730,346 L 722,342 L 714,336 L 706,328 L 698,320 L 690,312 L 682,304 L 674,296 L 666,288 L 658,280 L 650,272 L 642,265 L 634,258 L 626,252 L 618,246 L 610,240 L 602,235 L 594,230 L 586,225 L 578,220 L 570,215 L 562,210 L 554,205 L 546,200 L 538,195 L 530,190 L 522,185 L 514,180 L 506,175 L 498,170 L 490,165 L 482,160 L 474,155 L 466,150 L 458,145 L 450,140 L 442,135 L 434,130 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Australia */}
              <path 
                d="M 770,335 L 780,332 L 790,330 L 800,328 L 810,327 L 820,328 L 828,332 L 835,338 L 840,346 L 843,355 L 844,365 L 843,375 L 840,384 L 835,392 L 828,398 L 820,402 L 810,405 L 800,406 L 790,405 L 780,402 L 772,396 L 766,388 L 762,378 L 760,368 L 760,358 L 762,348 L 765,340 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Madagascar */}
              <path 
                d="M 580,390 L 585,388 L 590,392 L 593,398 L 594,405 L 593,412 L 590,418 L 585,422 L 580,424 L 576,420 L 574,412 L 574,404 L 576,396 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Japan */}
              <path 
                d="M 840,120 L 845,118 L 849,122 L 852,128 L 853,135 L 852,142 L 849,148 L 845,152 L 840,154 L 836,150 L 834,142 L 834,134 L 836,126 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />
              {/* Great Britain */}
              <path 
                d="M 380,100 L 385,98 L 389,102 L 392,108 L 393,115 L 392,122 L 389,128 L 385,132 L 380,134 L 376,130 L 374,122 L 374,114 L 376,106 Z" 
                fill="rgba(255, 255, 255, 0.05)" 
                stroke="rgba(255, 255, 255, 0.22)" 
                strokeWidth="1.2" 
              />

              {/* Key Global Destination Pins */}
              {[
                { name: "Dubai HQ", cx: 545, cy: 200, align: "left" },
                { name: "Riyadh", cx: 518, cy: 212, align: "right" },
                { name: "London", cx: 386, cy: 104, align: "left" },
                { name: "New York", cx: 205, cy: 125, align: "right" },
                { name: "Singapore", cx: 725, cy: 295, align: "left" },
                { name: "Tokyo", cx: 845, cy: 135, align: "left" }
              ].map((pin) => (
                <g key={pin.name} className="group cursor-pointer">
                  {/* Outer pulsing ring */}
                  <circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="8"
                    className="fill-none stroke-gold/40 stroke-[1.2]"
                  >
                    <animate
                      attributeName="r"
                      values="5;13;5"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-opacity"
                      values="0.85;0;0.85"
                      dur="3s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  {/* Small solid gold core */}
                  <circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="3.5"
                    className="fill-gold shadow-md group-hover:scale-125 transition-transform duration-300"
                  />
                  {/* Label text */}
                  <text
                    x={pin.cx + (pin.align === "left" ? 10 : -10)}
                    y={pin.cy + 3}
                    textAnchor={pin.align === "left" ? "start" : "end"}
                    className="font-sans text-[9px] font-bold fill-white/80 group-hover:fill-white transition-colors duration-300 select-none tracking-wider uppercase"
                  >
                    {pin.name}
                  </text>
                </g>
              ))}

              {/* Technical Blueprint Compass Rose (Bottom-Left Corner) */}
              <g transform="translate(85, 395) scale(0.72)" opacity="0.55">
                <circle cx="0" cy="0" r="24" fill="none" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" strokeDasharray="3,3" />
                <polygon points="0,0 -5,-28 0,-34" fill="var(--gold)" />
                <polygon points="0,0 5,-28 0,-34" fill="rgba(212, 175, 55, 0.4)" />
                <polygon points="0,0 -5,28 0,34" fill="rgba(255, 255, 255, 0.5)" />
                <polygon points="0,0 5,28 0,34" fill="rgba(255, 255, 255, 0.2)" />
                <polygon points="0,0 28,-5 34,0" fill="rgba(255, 255, 255, 0.5)" />
                <polygon points="0,0 28,5 34,0" fill="rgba(255, 255, 255, 0.2)" />
                <polygon points="0,0 -28,-5 -34,0" fill="rgba(255, 255, 255, 0.5)" />
                <polygon points="0,0 -28,5 -34,0" fill="rgba(255, 255, 255, 0.2)" />
                <text x="0" y="-38" textAnchor="middle" className="font-mono text-[9px] font-bold fill-gold">N</text>
                <text x="0" y="44" textAnchor="middle" className="font-mono text-[9px] fill-white/50">S</text>
                <text x="41" y="3" textAnchor="middle" className="font-mono text-[9px] fill-white/50">E</text>
                <text x="-41" y="3" textAnchor="middle" className="font-mono text-[9px] fill-white/50">W</text>
              </g>

              {/* Technical Blueprint Map Scale (Bottom-Center) */}
              <g transform="translate(425, 436)" opacity="0.65">
                <line x1="0" y1="0" x2="150" y2="0" stroke="white" strokeWidth="1.5" />
                <line x1="0" y1="-4" x2="0" y2="4" stroke="white" strokeWidth="1.5" />
                <line x1="75" y1="-3" x2="75" y2="3" stroke="white" strokeWidth="1" />
                <line x1="150" y1="-4" x2="150" y2="4" stroke="white" strokeWidth="1.5" />
                <text x="75" y="-8" textAnchor="middle" className="font-mono text-[8px] fill-white/60 tracking-wider">SCALE 1 : 45,000,000</text>
                <text x="0" y="11" textAnchor="middle" className="font-mono text-[8px] fill-white/50">0 KM</text>
                <text x="75" y="11" textAnchor="middle" className="font-mono text-[8px] fill-white/50">2500 KM</text>
                <text x="150" y="11" textAnchor="middle" className="font-mono text-[8px] fill-white/50">5000 KM</text>
              </g>

              {/* Technical Blueprint Metadata Legend Title Block (Bottom-Right Corner) */}
              <g transform="translate(735, 375)" opacity="0.75">
                <rect x="0" y="0" width="220" height="65" fill="rgba(4, 12, 10, 0.9)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" rx="2" />
                <text x="10" y="16" className="font-mono text-[9px] font-bold fill-gold tracking-widest">TEX & TURNKEY INTERIORS</text>
                <line x1="10" y1="23" x2="210" y2="23" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <text x="10" y="34" className="font-mono text-[8px] fill-white/60 tracking-wider">MAP REF: TT-GL-2026</text>
                <text x="10" y="45" className="font-mono text-[8px] fill-white/60 tracking-wider">PROJECTION: ROBINSON STANDARD</text>
                <text x="10" y="56" className="font-mono text-[8px] fill-white/60 tracking-wider">PROJECT DEPOTS: ACTIVE GLOBAL PORTAL</text>
              </g>
            </svg>
          </div>

          {/* Stats & Logo Split Pill Bar - 100% asymmetric colors and curved transition cut */}
          <div className="w-full max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row items-stretch rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#0c241e] shadow-2xl">
              
              {/* Left Part: Stats Container (Dark forest-green) */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-br from-[#0c241e] to-[#061411]">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                  {[
                    { count: 25, suffix: "+", label: "Years Experience" },
                    { count: 98, suffix: "%", label: "Client Satisfaction" },
                    { count: 150, suffix: "+", label: "Expert Team" },
                    { count: 15, suffix: "%", label: "Annual Value Eng" },
                  ].map((s) => (
                    <div key={s.label} className="text-left">
                      <div className="font-display font-bold text-4xl md:text-5xl text-gold tracking-tight mb-2">
                        <Counter to={s.count} suffix={s.suffix} />
                      </div>
                      <div className="text-[10px] md:text-xs text-white/80 tracking-wider font-semibold">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] md:text-xs text-white/80 border-t border-white/5 pt-4 font-semibold tracking-wider uppercase">
                  We Collaborate With 1500+ Companies
                </div>
              </div>

              {/* Right Part: Logos Cutout Panel (Clean light background with custom card logo containers and rounded transition edge) */}
              <div className="lg:w-[38%] bg-[#f9faf9] p-8 md:p-12 flex flex-col justify-center items-center text-center relative rounded-t-[2.5rem] lg:rounded-t-none lg:rounded-l-[2.5rem] border-t lg:border-t-0 border-white/10 shadow-inner">
                <span className="text-[10px] text-emerald-950 font-bold uppercase tracking-widest mb-4">
                  1500+ Collaborations
                </span>
                <div className="grid grid-cols-2 gap-4 w-full max-w-[280px]">
                  {[vidaLogo, fairmontLogo, movenpickLogo, jumeirahLogo].map((logo, i) => (
                    <div
                      key={i}
                      className="h-12 flex items-center justify-center bg-white rounded-2xl p-2 border border-emerald-950/5 shadow-sm hover:scale-[1.04] transition-all duration-300 group"
                    >
                      <img
                        src={logo}
                        alt="Collaborator Brand"
                        className="h-full max-h-8 w-auto object-contain filter grayscale opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Bottom Banner (Contained rounded banner card matching the hero style - clean crops, no blending bleed) */}
      <section className="w-full bg-[#0a100f] p-4 md:p-6 pb-6 relative z-10">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden py-28 md:py-36 px-6 shadow-2xl">
          {/* Background image mockup inside the contained box */}
          <div className="absolute inset-0 z-0">
            <img
              src={imgJoinery}
              alt="Seamless joinery factory environment"
              className="w-full h-full object-cover filter brightness-[0.70] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-black/60 z-[1]" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="font-display font-bold text-3xl md:text-5xl text-white leading-tight mb-4"
            >
              Delivering the turnkey interior <br />
              <span className="text-gold">solutions of your dreams.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10"
            >
              Built on craftsmanship, value engineering, and a commitment to meeting client goals without compromising on excellence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              <Button variant="default" size="lg" asChild>
                <a href="#cta">
                  Get in Touch <ArrowUpRight className="w-5 h-5 ml-2" strokeWidth={2.5} />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
