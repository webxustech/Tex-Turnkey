import { motion } from "motion/react";

// Eagerly import all logos from the "Our Client Logo" directory
const logoModules = import.meta.glob("../../assets/Our Client Logo/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// Filter out internal assets or text layouts and keep company logos
const LOGO_URLS = Object.keys(logoModules)
  .filter((k) => !k.includes("New-About-Text") && !k.includes("Tex-Tunrkey-new-Logo"))
  .sort()
  .map((k) => logoModules[k]);

// Duplicating the array twice to ensure seamless infinite looping scroll
const SCROLL_LOGOS = [...LOGO_URLS, ...LOGO_URLS];

export function Clients() {
  if (LOGO_URLS.length === 0) return null;

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="uppercase text-[10px] text-gold/80 tracking-[0.3em] font-medium"
        >
          Trusted by Industry Leaders &amp; Developers
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-foreground font-bold text-base md:text-lg max-w-2xl mx-auto mt-4"
        >
          Our clients include high-end hotels, luxury homes, and modern spaces each designed with precision, elegance, and personalized attention to detail.
        </motion.p>
      </div>

      <div className="relative w-full flex flex-col items-center justify-center pointer-events-none select-none gap-6 md:gap-10">
        {/* Left and Right gradient overlays to create a smooth feathered fade-out edge */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* First seamless scrolling marquee container */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            className="flex gap-12 md:gap-20 items-center whitespace-nowrap min-w-full"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 40,
              repeat: Infinity,
            }}
          >
            {SCROLL_LOGOS.map((logo, idx) => (
              <div
                key={`row1-${logo}-${idx}`}
                className="flex items-center justify-center h-[74px] md:h-[110px] w-[202px] md:w-[258px] shrink-0 transition-all duration-300 opacity-75 hover:opacity-100 hover:scale-105"
              >
                <img
                  src={logo}
                  alt={`Partner Brand Logo ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain filter grayscale-[30%] contrast-110 brightness-110 hover:grayscale-0 transition-all duration-300 pointer-events-auto cursor-pointer"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Second seamless scrolling marquee container (Reverse direction) */}
        <div className="flex w-full overflow-hidden">
          <motion.div
            className="flex gap-12 md:gap-20 items-center whitespace-nowrap min-w-full"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              ease: "linear",
              duration: 45,
              repeat: Infinity,
            }}
          >
            {[...SCROLL_LOGOS].reverse().map((logo, idx) => (
              <div
                key={`row2-${logo}-${idx}`}
                className="flex items-center justify-center h-[74px] md:h-[110px] w-[202px] md:w-[258px] shrink-0 transition-all duration-300 opacity-75 hover:opacity-100 hover:scale-105"
              >
                <img
                  src={logo}
                  alt={`Partner Brand Logo Rev ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain filter grayscale-[30%] contrast-110 brightness-110 hover:grayscale-0 transition-all duration-300 pointer-events-auto cursor-pointer"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
