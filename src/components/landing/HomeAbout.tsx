import { motion } from "motion/react";
import { Hotel, Building2, Home } from "lucide-react";

import websiteBg from "@/assets/website-background.png";
import imgInterior from "@/assets/signature_approach_interior.png";

export function HomeAbout() {
  return (
    <section 
      id="about" 
      className="relative py-32 md:py-48 px-6 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${websiteBg})` }}
    >
      {/* Background glow accents */}
      <div className="absolute inset-0 bg-background/90" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-[var(--gold)] opacity-[0.02] blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-gold" />
              <span className="uppercase text-xs text-gold tracking-[0.3em] font-medium">
                Signature Approach
              </span>
            </div>
            <h2 className="font-display font-light text-4xl md:text-6xl lg:text-[5.5rem] leading-[1.05] tracking-tight">
              <span className="text-white">Visions Realized.</span><br />
              <span className="text-gold italic pr-4">Craftsmanship Mastered.</span><br />
              <span className="text-white">Absolute Precision.</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block max-w-xs text-right"
          >
             <p className="text-sm text-white/50 uppercase tracking-widest font-sans">End-to-End Interior Architecture</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start relative z-10">
          
          {/* Left Column: Large Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-sm">
               <motion.img 
                 whileHover={{ scale: 1.03 }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
                 src={imgInterior}
                 alt="Bespoke luxury interior execution"
                 loading="lazy"
                 decoding="async"
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />
            </div>

            {/* Overlapping Detail Block */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-8 right-4 sm:right-6 lg:-right-10 bg-background border border-white/10 p-6 sm:p-8 md:p-10 max-w-[320px] backdrop-blur-xl shadow-2xl"
            >
              <div className="uppercase text-[10px] text-gold tracking-[0.2em] mb-3 font-semibold">Master Craft</div>
              <h4 className="font-display text-2xl text-white mb-3">Bespoke Execution</h4>
              <p className="text-sm text-white/60 leading-relaxed font-sans font-light">
                Uncompromising attention to detail across every spatial dimension. Design, procurement, and execution orchestrating seamlessly as one.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Copy & Sectors */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            {/* 2–3 Sentence Brand Statement */}
            <p className="text-white text-xl md:text-2xl lg:text-[1.75rem] leading-[1.6] mb-8 font-display font-light">
              We eliminate the friction of high-end interior construction by uniting visionary spatial
              design with <span className="text-gold italic">seamless turnkey execution</span>. We de-risk complexity, ensuring your aesthetic vision
              is brought to life with uncompromising quality.
            </p>

            {/* Secondary explanatory copy */}
            <p className="text-white/60 text-sm md:text-base leading-relaxed mb-16 font-sans font-light">
              As a single-source interior partner, Tex &amp; Turnkey Interiors LLC orchestrates every bespoke door, custom panel, and fine furniture module. Our integrated approach guarantees timeline velocity, unparalleled attention to detail, and a master-level finish.
            </p>

            {/* Redesigned Minimal Sectors List */}
            <div className="flex flex-col gap-0 border-t border-white/10 mb-16">
              {[
                {
                  icon: Hotel,
                  title: "Hospitality Focus",
                  desc: "Corridors, guestrooms & five-star suites",
                },
                {
                  icon: Building2,
                  title: "Commercial Scale",
                  desc: "Corporate landmarks & executive spaces",
                },
                {
                  icon: Home,
                  title: "Residential Luxury",
                  desc: "Tailored private estates & villas",
                },
              ].map((sector, i) => (
                <div
                  key={sector.title}
                  className="group py-6 border-b border-white/10 flex items-center justify-between cursor-pointer hover:border-gold/50 transition-colors duration-500"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-white/20 font-display text-2xl group-hover:text-gold transition-colors duration-500">
                      0{i + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-lg text-white group-hover:text-gold transition-colors duration-500 mb-1">
                        {sector.title}
                      </h4>
                      <p className="text-xs text-white/50 font-sans font-light tracking-wide">{sector.desc}</p>
                    </div>
                  </div>
                  <sector.icon className="w-5 h-5 text-white/20 group-hover:text-gold transition-all duration-500 group-hover:-translate-x-2" strokeWidth={1} />
                </div>
              ))}
            </div>

            {/* CTA Elements */}
            <div className="flex items-center gap-8">
              <a
                href="/about"
                className="group flex items-center gap-4 text-sm font-sans uppercase tracking-[0.15em] text-white hover:text-gold transition-colors duration-300"
              >
                <span>Explore Philosophy</span>
                <span className="w-10 h-[1px] bg-white/30 group-hover:bg-gold group-hover:w-16 transition-all duration-500" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
