import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { Home, Building2, ArrowUpRight } from "lucide-react";
import HighlightCard from "@/components/ui/highlight-card";
import { Magnetic } from "@/components/ui/magnetic";

export function CTABanner() {
  return (
    <section id="cta" className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-5">
        <CTAHalf
          icon={Home}
          tone="gold"
          tag="Residential & Private Clients"
          title="Transform your space into an extraordinary home."
          desc="Book a private interior design and costing consultation. Discover custom fit-out, joinery, and soft furnishing solutions tailored to your lifestyle."
          cta="Request Private Consult"
          inquiry="residential"
        />
        <CTAHalf
          icon={Building2}
          tone="blue"
          tag="Hospitality & Commercial Partners"
          title="Incredible turnkey interiors, delivered at scale."
          desc="Partner with our Dubai-based joinery and project execution experts. Settle specifications, value engineering frameworks, and full project scopes."
          cta="Request Turnkey Proposal"
          inquiry="commercial"
        />
      </div>
    </section>
  );
}

function CTAHalf({
  icon: Icon,
  tone,
  tag,
  title,
  desc,
  cta,
  inquiry,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone: "gold" | "blue";
  tag: string;
  title: string;
  desc: string;
  cta: string;
  inquiry: "residential" | "commercial";
}) {
  const isGold = tone === "gold";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="min-h-[340px] w-full"
    >
      <Link
        to="/contact"
        search={{ inquiry }}
        hash="consultation-form"
        aria-label={`${tag} — ${cta}`}
        className="block h-full w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <HighlightCard
          titleSize="text-3xl md:text-4xl"
          subtitle={
            <div>
              <Icon className={`w-8 h-8 mb-6 ${isGold ? "text-gold" : "text-electric"}`} />
              <p className={`uppercase text-[10px] tracking-widest font-bold mb-3 ${isGold ? "text-gold" : "text-electric"}`}>
                {tag}
              </p>
            </div>
          }
          title={title}
          description={[desc]}
          footer={
            <div className="mt-10 md:mt-14 relative flex items-center justify-start py-4">
              {/* Subtle radial glow to detach button from the background */}
              <div 
                className={`absolute -left-8 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[60px] opacity-30 pointer-events-none ${
                  isGold ? "bg-gold" : "bg-electric"
                }`} 
              />
              <Magnetic intensity={0.15}>
                <div
                  className={`relative z-10 inline-flex w-fit items-center gap-2 px-8 py-4 rounded-full font-bold tracking-wide uppercase text-sm cursor-pointer transition-transform ${
                    isGold ? "gold-gradient text-background animate-idle-pulse hover:animate-none hover:shadow-[var(--shadow-glow-gold)] hover:scale-[1.02]" : "bg-[color:var(--electric)] text-background shadow-[0_0_20px_rgba(37,99,235,0.2)] animate-idle-pulse hover:animate-none hover:scale-[1.02] hover:shadow-[var(--shadow-glow-blue)]"
                  }`}
                >
                  {cta} <ArrowUpRight className="w-4 h-4 ml-1" />
                </div>
              </Magnetic>
            </div>
          }
        />
      </Link>
    </motion.div>
  );
}
