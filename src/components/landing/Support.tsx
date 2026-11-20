import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wrench,
  Hammer,
  Palette,
  Compass,
  Layers,
  LifeBuoy,
  Plus,
} from "lucide-react";
import websiteBg2 from "@/assets/website-background-2.png";

const faqs = [
  { 
    q: "What services are included in your turnkey solutions?", 
    a: "We deliver full end-to-end interior turnkey services, starting from spatial planning, interior design, precise estimation, and value engineering, to raw material procurement, joinery manufacturing, on-site fit-out, and final installation." 
  },
  { 
    q: "What project categories do you specialize in?", 
    a: "Our team has decades of combined experience delivering bespoke, premium interior solutions for luxury hospitality, corporate commercial offices, and high-end residential projects (including luxury villas and penthouses)." 
  },
  { 
    q: "Where are your interior elements manufactured?", 
    a: "All custom carpentry, metalwork, joinery, and furnishing pieces are crafted in our modern, fully automated 50,000 sq ft production facility in Dubai, ensuring exceptional precision and speed." 
  },
  { 
    q: "How does your team approach value engineering?", 
    a: "Our foundation is built on meeting client goals without compromising on excellence. We thoroughly analyze design drawings to optimize material selections, joinery methods, and installation logistics to deliver outstanding cost value." 
  },
  { 
    q: "What is your typical project timeline?", 
    a: "Timelines depend on scope and layout complexity. However, by running fully in-house design, procurement, and joinery manufacturing, we dramatically compress lead times compared to typical interior fit-out agencies." 
  },
  { 
    q: "Do you offer post-installation warranties?", 
    a: "Absolutely. Backed by our Dubai production facility and master craftsmen, every project is delivered with comprehensive workmanship guarantees, joinery warranties, and reactive client care." 
  },
];

const supportCards: { icon: any; title: string; desc: string; b2b?: boolean }[] = [
  { icon: Palette, title: "Design Solutions", desc: "Detailed shop drawings, spatial optimization, and material boards." },
  { icon: Compass, title: "Estimation & Costing", desc: "Precise bills of quantities, budget outlines, and value engineering." },
  { icon: Layers, title: "Procurement & Sourcing", desc: "Worldwide sourcing of premium wood, glass, metals, fabrics, and leather." },
  { icon: Hammer, title: "Joinery Production", desc: "Automated custom craftsmanship inside our 50,000 sq ft Dubai factory." },
  { icon: Wrench, title: "Execution & Fit-Out", desc: "Dedicated on-site site managers, engineers, and master fitters." },
  { icon: LifeBuoy, title: "Quality Handover", desc: "Rigorous final checks and pristine white-glove installation." },
];

export function Support() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section 
      id="support" 
      className="relative py-32 md:py-40 px-6 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${websiteBg2})` }}
    >
      <div className="absolute inset-0 bg-background/85 z-0" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-16 relative z-10">
        {/* FAQ */}
        <div className="lg:col-span-3">
          <p className="uppercase text-[10px] font-bold tracking-widest text-gold mb-4">Support</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight mb-10">
            Frequently <span className="text-gold">asked</span>.
          </h2>

          <div className="flex flex-col">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="relative border-b border-white/10">
                  {/* gold accent bar */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "100%", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="absolute left-0 top-0 w-[3px] gold-gradient rounded-r"
                      />
                    )}
                  </AnimatePresence>

                  <button
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 pl-5 pr-2 text-left transition-colors"
                  >
                    <span className={`font-display font-semibold text-base md:text-lg transition-colors ${isOpen ? "text-gold" : "text-foreground"}`}>
                      {f.q}
                    </span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0">
                      <Plus className={`w-5 h-5 ${isOpen ? "text-gold" : "text-muted-foreground"}`} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pl-5 pr-8 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Support cards */}
        <div className="lg:col-span-2">
          <p className="uppercase text-[10px] font-bold tracking-widest text-electric mb-4">Resources</p>
          <h3 className="font-display font-bold text-3xl md:text-4xl mb-8">How can we help?</h3>
          <div className="grid grid-cols-2 gap-3">
            {supportCards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.title}
                  href="#cta"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="relative glass rounded-lg p-5 hover:-translate-y-1 transition-transform group"
                >
                  {c.b2b && (
                    <span className="absolute top-3 right-3 uppercase text-[0.6rem] px-2 py-0.5 rounded bg-[color-mix(in_oklab,var(--gold)_25%,transparent)] text-gold border border-[color-mix(in_oklab,var(--gold)_40%,transparent)]">
                      B2B
                    </span>
                  )}
                  <Icon className="w-7 h-7 text-electric mb-3" strokeWidth={1.8} />
                  <div className="font-display font-semibold text-sm mb-1">{c.title}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{c.desc}</div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
