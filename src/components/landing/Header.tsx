import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import {
  Menu,
  X,
  Wind,
  Compass,
  Hammer,
  Layers,
  Sofa,
  LayoutDashboard,
  Brush,
  Cpu,
  ChevronDown,
  Phone,
  BookOpen
} from "lucide-react";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { LinkButton } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { MagneticButton } from "@/components/ui/MagneticButton";
const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const solutions = [
  {
    name: "Window Systems",
    description: "High-performance architectural glass",
    href: "/services/window-systems",
    icon: Wind
  },
  {
    name: "Design Solutions",
    description: "Spatial architecture & engineering",
    href: "/services/design-solutions",
    icon: Compass
  },
  {
    name: "Fit-Out and Joinery",
    description: "Automated precision timbercraft",
    href: "/services/fit-out-and-joinery",
    icon: Hammer
  },
  {
    name: "Fabric & Leather",
    description: "Premium architectural surfaces",
    href: "/services/fabric-and-leather",
    icon: Layers
  },
  {
    name: "Soft Furnishings",
    description: "Textures of comfort & motorization",
    href: "/services/soft-furnishings",
    icon: Sofa
  },
  {
    name: "Furniture",
    description: "Loose & fixed luxury contract items",
    href: "/services/furniture",
    icon: Sofa
  },
  {
    name: "Wall Dressing",
    description: "Vertical architectural statements",
    href: "/services/wall-dressing",
    icon: LayoutDashboard
  },
  {
    name: "Artistic Finishes",
    description: "Decorative micro-cementing & plaster",
    href: "/services/artistic-finishes",
    icon: Brush
  },
  {
    name: "Smart Home Technology",
    description: "Intelligent low-voltage integrations",
    href: "/services/smart-home-technology",
    icon: Cpu
  }
];

const callsToAction = [
  { name: "View All Services", href: "/services", icon: BookOpen },
  { name: "Contact Sourcing", href: "/contact", icon: Phone }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  useEffect(() => {
    if (!open) setServicesOpen(false);
  }, [open]);

  return (
    <>
      <AnimatePresence>
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[min(96%,1180px)]"
        >
            <div className="glass-nav rounded-full px-3 md:px-5 h-16 flex items-center justify-between">
              <a href="/" className="flex items-center gap-2.5 pl-2 group relative z-10">
                <img
                  src={logo}
                  alt="Tex & Turnkey Interiors"
                  className="h-9 w-auto object-contain"
                  draggable={false}
                />
                <span className="font-display font-bold tracking-tight text-base">
                  Tex <span className="text-gold">&</span> Turnkey Interiors
                </span>
              </a>

              <nav className="hidden lg:flex items-center gap-1 relative" onMouseLeave={() => setHoveredIndex(null)}>
                {navLinks.map((l, index) => {
                  const isHovered = hoveredIndex === index;

                  if (l.label === "Services") {
                    return (
                      <Popover key={l.href} className="relative" onMouseEnter={() => setHoveredIndex(index)}>
                        <PopoverButton className="relative z-10 inline-flex items-center gap-x-1 text-sm text-foreground/80 hover:text-foreground px-4 py-2 rounded-full transition-colors outline-none cursor-pointer group">
                          <span>Services</span>
                          <ChevronDown className="w-3.5 h-3.5 opacity-70 group-data-[open]:rotate-180 transition-transform" />
                        </PopoverButton>
                        {isHovered && (
                          <motion.div
                            layoutId="nav-hover-pill"
                            className="absolute inset-0 bg-white/10 rounded-full z-0"
                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                          />
                        )}

                        <PopoverPanel
                          transition
                          className="absolute left-1/2 z-50 mt-5 flex w-screen max-w-5xl -translate-x-1/2 bg-transparent px-4 transition data-closed:translate-y-2 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in"
                        >
                          <div className="w-screen max-w-5xl flex-auto overflow-hidden rounded-[2rem] bg-nav-dropdown/98 backdrop-blur-xl border border-white/10 text-sm/6 shadow-2xl">
                            <div className="grid grid-cols-3 gap-6 p-8">
                              {solutions.map((item) => (
                                <motion.a
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                  key={item.name}
                                  href={item.href}
                                  className="group relative flex gap-x-4 rounded-2xl p-4 hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                                >
                                  <div className="flex size-11 flex-none items-center justify-center rounded-xl bg-white/5 text-gold/80 group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                                    <item.icon className="size-5" />
                                  </div>
                                  <div>
                                    <span className="font-semibold text-white group-hover:text-gold transition-colors block">
                                      {item.name}
                                    </span>
                                    <p className="mt-1 text-xs text-white/50 leading-normal line-clamp-2">
                                      {item.description}
                                    </p>
                                  </div>
                                </motion.a>
                              ))}
                            </div>
                            <div className="grid grid-cols-2 divide-x divide-white/10 bg-white/[0.02]">
                              {callsToAction.map((item) => (
                                <a
                                  key={item.name}
                                  href={item.href}
                                  className="flex items-center justify-center gap-x-2 p-4 font-semibold text-white/80 hover:text-white hover:bg-white/5 transition-colors text-xs uppercase tracking-wider font-sans"
                                >
                                  <item.icon className="size-4 text-gold/70" />
                                  {item.name}
                                </a>
                              ))}
                            </div>
                          </div>
                        </PopoverPanel>
                      </Popover>
                    );
                  }

                  return (
                    <div key={l.href} className="relative" onMouseEnter={() => setHoveredIndex(index)}>
                      <a
                        href={l.href}
                        className="relative z-10 block text-sm text-foreground/80 hover:text-foreground px-4 py-2 rounded-full transition-colors"
                      >
                        {l.label}
                      </a>
                      {isHovered && (
                        <motion.div
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 bg-white/10 rounded-full z-0"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <MagneticButton strength={20}>
                  <LinkButton
                    to="/contact"
                    variant="default"
                    className="hidden md:inline-flex relative z-10 shadow-[0_0_20px_rgba(200,169,126,0.2)]"
                  >
                    Book Consultation
                  </LinkButton>
                </MagneticButton>
                <button
                  aria-label="Toggle menu"
                  onClick={() => setOpen((v) => !v)}
                  className="lg:hidden relative z-10 w-10 h-10 grid place-items-center rounded-full border border-white/10 bg-white/5"
                >
                  {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.header>
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-40 w-[min(94%,520px)] glass-nav rounded-2xl p-5 lg:hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((l) => {
                if (l.label === "Services") {
                  return (
                    <div key={l.href} className="flex flex-col">
                      <button
                        onClick={() => setServicesOpen((v) => !v)}
                        className="text-base text-foreground/85 hover:text-gold hover:bg-white/5 transition-colors py-3 px-3 rounded-lg flex items-center justify-between w-full text-left outline-none cursor-pointer group"
                      >
                        <span>{l.label}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? "rotate-180 text-gold" : "opacity-60"}`} />
                      </button>
                      
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="overflow-hidden pl-4 pr-2 flex flex-col gap-1 border-l border-white/10 ml-4 my-1"
                          >
                            {solutions.map((s) => (
                              <a
                                key={s.name}
                                href={s.href}
                                onClick={() => {
                                  setServicesOpen(false);
                                  setOpen(false);
                                }}
                                className="text-sm text-foreground/75 hover:text-gold transition-colors py-2.5 px-3 rounded-lg flex items-center gap-2.5 hover:bg-white/5"
                              >
                                <s.icon className="w-4 h-4 text-gold/80" />
                                <span>{s.name}</span>
                              </a>
                            ))}
                            <div className="h-px bg-white/5 my-2" />
                            <a
                              href="/services"
                              onClick={() => {
                                setServicesOpen(false);
                                setOpen(false);
                              }}
                              className="text-xs uppercase tracking-wider font-semibold text-gold/90 hover:text-white transition-colors py-2 px-3 rounded-lg flex items-center gap-2"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>View All Services</span>
                            </a>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-base text-foreground/85 hover:text-gold hover:bg-white/5 transition-colors py-3 px-3 rounded-lg"
                  >
                    {l.label}
                  </a>
                );
              })}
              <LinkButton
                to="/contact"
                variant="default"
                className="mt-2 w-full text-center py-3"
              >
                Book Consultation
              </LinkButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom CTA for Thumb-Reach */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-[400px] pointer-events-none flex justify-center">
        <div className="pointer-events-auto w-full">
          <LinkButton
            to="/contact"
            variant="default"
            size="lg"
            className="w-full shadow-[0_10px_40px_rgba(200,169,126,0.4)] border border-gold/40 text-sm py-4"
          >
            Book Consultation
          </LinkButton>
        </div>
      </div>
    </>
  );
}
