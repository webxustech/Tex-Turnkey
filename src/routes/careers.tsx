import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { STATIC_CAREERS } from "@/data/careers";
import { submitStaticCareerApplication } from "@/lib/staticForms";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Support } from "@/components/landing/Support";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Factory, Crown, Layers, Sparkles, X, Upload } from "lucide-react";

import heroVideo from "@/assets/our-cosmic-journey.mp4";
import imgJoinery from "@/assets/about_who_we_are.png";
import imgControl from "@/assets/technology_building_control.png";
import imgBms from "@/assets/technology_bms.png";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/careers")({
  component: CareersPage,
  head: () => ({
    meta: [
      { title: "Join Our Craftsmanship | Tex & Turnkey Interiors" },
      {
        name: "description",
        content:
          "Shape luxury spaces that inspire. Join our team of master craftsmen and interior architects at Tex & Turnkey.",
      },
    ],
  }),
});

/* =========================================================================
   1. INFINITE MARQUEE COMPONENT
   ========================================================================= */
const InfiniteMarquee = () => {
  const words = [
    "Precision", "•", "Engineering", "•", "Aesthetics", "•", "Automation", "•", "Dubai", "•",
    "Master Craft", "•", "Luxury", "•", "Architecture", "•"
  ];

  return (
    <div className="w-full overflow-hidden flex whitespace-nowrap bg-white/5 border-y border-white/10 py-6">
      <div className="flex animate-[scroll-right_40s_linear_infinite] shrink-0">
        {[...words, ...words, ...words].map((word, i) => (
          <span
            key={i}
            className={`px-4 md:px-8 font-sans text-sm md:text-base tracking-widest uppercase ${word === "•" ? "text-gold/40" : "text-white/60 font-medium"}`}
          >
            {word}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll-right {
          from { transform: translateX(0); }
          to { transform: translateX(-33.3333%); }
        }
      `}</style>
    </div>
  );
};

/* =========================================================================
   2. ROLES LIST ITEM (Hover Image Trail Simulation & GSAP Fade)
   ========================================================================= */
const RoleRow = ({ role, imgUrl, onViewDetails }: { role: any; imgUrl: string; index?: number; onViewDetails: () => void }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  // Magnetic hover effect values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.1);
    y.set(relY * 0.1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    if (!rowRef.current) return;
    gsap.fromTo(
      rowRef.current,
      { opacity: 0, y: 30, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <div
      ref={rowRef}
      className="group relative border-b border-white/10 py-10 md:py-14 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onViewDetails}
    >
      {/* Background Hover Image Reveal (Cinematic Effect) */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-40 scale-95 group-hover:scale-100 transition-all duration-700 ease-out pointer-events-none">
        <img src={imgUrl} alt={role.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>

      <div className="relative z-10 w-full md:w-1/2 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="text-[10px] md:text-xs font-sans tracking-widest uppercase text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
            {role.department}
          </span>
          <span className="text-[10px] md:text-xs text-white/50 font-sans tracking-widest uppercase">
            {role.type}
          </span>
        </div>
        <motion.h4 
          style={{ x: springX, y: springY }}
          className="font-display font-bold text-3xl md:text-5xl text-white group-hover:text-gold transition-colors duration-500 tracking-tight"
        >
          {role.title}
        </motion.h4>
      </div>

      <div className="relative z-10 w-full md:w-1/4 flex flex-col items-start md:items-end gap-6 md:gap-0 justify-between h-full pointer-events-none">
        <p className="text-sm font-sans text-white/40 mb-4 md:mb-0 md:absolute md:top-0 md:right-0">
          {role.location}
        </p>
        <button 
          className="inline-flex items-center gap-3 text-sm font-semibold tracking-wider uppercase text-white/80 group-hover:text-white transition-colors mt-auto md:mt-12 pointer-events-auto"
        >
          View Details
          <div className="w-10 h-10 rounded-full border border-white/20 grid place-items-center bg-white/5 group-hover:bg-gold group-hover:border-gold group-hover:text-background transition-all duration-500">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   3. MAIN PAGE COMPONENT
   ========================================================================= */
function CareersPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);

  const [selectedRole, setSelectedRole] = useState<any | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  // Lock body scroll when a modal is open
  useEffect(() => {
    if (selectedRole) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [selectedRole]);

  const openRoles = STATIC_CAREERS.filter((c) => c.is_active);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', coverLetter: '' });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !resumeFile) return;

    setSubmitStatus('submitting');

    try {
      const result = await submitStaticCareerApplication({
        career_id: selectedRole.id,
        role_title: selectedRole.title,
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        cover_letter: formData.coverLetter,
        resume_filename: resumeFile.name,
      });

      if (result.success) {
        setSubmitStatus('success');
        toast.success(`Application submitted (${result.ticketId}).`);
        setTimeout(() => {
          setIsApplying(false);
          setSelectedRole(null);
          setSubmitStatus('idle');
          setFormData({ fullName: '', email: '', phone: '', coverLetter: '' });
          setResumeFile(null);
        }, 2000);
      }
    } catch (err) {
      setSubmitStatus('error');
      console.error("Submission error", err);
      toast.error('Unable to submit application. Please try again.');
    }
  };

  // GSAP Parallax & Reveals
  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      // Hero Image Parallax
      gsap.to(".hero-bg", {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Bento Grid Entrance
      gsap.fromTo(
        ".bento-item",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: bentoRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="overflow-x-hidden w-full max-w-full min-h-screen bg-background text-white selection:bg-gold/30 selection:text-gold pt-0">
      <Header />

      {/* A: ATTENTION (HERO) - Cinematic Center, 2-Line Rule */}
      <section ref={heroRef} className="relative w-full min-h-[100dvh] flex flex-col justify-end pb-16 md:pb-24 px-6 pt-16 overflow-hidden">
        {/* Deep Radial Wash Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-background/40 to-background z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            src={heroVideo}
            className="hero-bg w-full h-[120%] object-cover object-center opacity-80 scale-105 origin-top"
          />
        </div>

        <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-display font-bold text-[clamp(3rem,6vw,6.5rem)] leading-[0.95] tracking-tighter text-white max-w-5xl"
          >
            Shape Luxury. <br />
            Join Our <span className="text-gold">Craftsmanship.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="mt-8 text-white/60 font-sans text-base md:text-lg max-w-[50ch] mx-auto leading-relaxed"
          >
            Bring your expertise to a world-class team of interior engineers and master artisans. We build spaces that define global luxury.
          </motion.p>
        </div>
      </section>

      {/* INFINITE MARQUEE */}
      <InfiniteMarquee />

      {/* I: INTEREST (BENTO GRID) - Gapless, Dense Grid */}
      <section className="relative py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mb-10 md:mb-16">
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[1.05]">
            Engineered for <br />
            <span className="text-gold">Excellence.</span>
          </h2>
        </div>

        <div ref={bentoRef} className="grid grid-cols-1 md:grid-cols-4 grid-flow-dense gap-4 md:gap-6">
          {/* Large Feature Card (Col Span 2, Row Span 2) */}
          <div className="bento-item md:col-span-2 md:row-span-2 relative rounded-[2.5rem] bg-white/[0.02] border border-white/10 p-10 overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <img src={imgControl} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" alt="State of the art" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-[400px]">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 mb-8">
                <Factory className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-4 text-white">
                  State-of-the-Art Scale
                </h3>
                <p className="font-sans text-white/80 leading-relaxed text-lg max-w-sm">
                  Access the finest European automated CNC machinery inside our 50,000 sq ft Dubai production facility.
                </p>
              </div>
            </div>
            {/* Liquid Glass Refraction Effect */}
            <div className="absolute inset-0 rounded-[2.5rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] pointer-events-none" />
          </div>

          {/* Medium Card (Col Span 2) */}
          <div className="bento-item md:col-span-2 relative rounded-[2rem] bg-white/[0.02] border border-white/10 p-8 overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <img src={imgJoinery} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" alt="Master craft" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col justify-between h-full min-h-[200px]">
              <Crown className="w-8 h-8 text-gold mb-6" />
              <div>
                <h3 className="font-display font-bold text-2xl tracking-tight mb-2">Master Craft</h3>
                <p className="font-sans text-white/80 text-sm">Work alongside industry veterans to deliver zero-compromise excellence.</p>
              </div>
            </div>
          </div>

          {/* Small Card 1 */}
          <div className="bento-item md:col-span-1 relative rounded-[2rem] bg-white/[0.02] border border-white/10 p-8 overflow-hidden group hover:bg-white/[0.04] transition-colors">
            <div className="absolute inset-0 z-0">
              <img src={imgBms} className="w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700" alt="Global Impact" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <Layers className="w-8 h-8 text-gold mb-6" />
              <div>
                <h3 className="font-display font-bold text-xl tracking-tight mb-2">Global Impact</h3>
                <p className="font-sans text-white/80 text-sm">Deploying luxury fit-outs worldwide.</p>
              </div>
            </div>
          </div>

          {/* Small Card 2 */}
          <div className="bento-item md:col-span-1 relative rounded-[2rem] bg-white/[0.02] border border-white/10 p-8 overflow-hidden group hover:bg-white/[0.04] transition-colors">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                src={heroVideo}
                className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <Sparkles className="w-8 h-8 text-gold mb-6" />
              <div>
                <h3 className="font-display font-bold text-xl tracking-tight mb-2">Innovation</h3>
                <p className="font-sans text-white/80 text-sm">Pioneering smart integrations.</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* D: DESIRE (GSAP LIST) - Cinematic Role Rows */}
      <section className="relative py-16 md:py-24 px-6 bg-background border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 md:mb-16">
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-[1.05]">
              Open <span className="text-gold">Positions.</span>
             </h2>
            <p className="font-sans text-white/50 text-sm md:text-base max-w-sm leading-relaxed">
              Discover your next career milestone. We are actively looking for talented individuals to join our operations in Dubai.
            </p>
          </div>

          <div className="flex flex-col border-t border-white/10">
            {openRoles.map((role, i) => (
              <RoleRow 
                key={role.title} 
                role={role} 
                imgUrl={role.image_url || imgBms} 
                index={i} 
                onViewDetails={() => {
                  setSelectedRole(role);
                  setIsApplying(false);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      <Support />
      <Footer />

      {/* --- MODAL SYSTEM --- */}

      {/* 1. Job Details Modal */}
      <AnimatePresence>
        {selectedRole && !isApplying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-background/80 backdrop-blur-xl"
          >
            {/* Modal Overlay Click to Close */}
            <div className="absolute inset-0" onClick={() => setSelectedRole(null)} />
            
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-950/90 border border-white/10 rounded-[2rem] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row shadow-2xl z-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
            >
              <button onClick={() => setSelectedRole(null)} className="absolute top-6 right-6 z-20 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full p-2">
                <X className="w-6 h-6" />
              </button>
              
              {/* Left Side: Sticky Details */}
              <div className="w-full md:w-2/5 bg-white/5 p-8 md:p-12 border-r border-white/10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                   <img src={selectedRole.image_url || selectedRole.img || imgBms} alt={selectedRole.title} className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-xs font-sans tracking-widest uppercase text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                      {selectedRole.department}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-4">{selectedRole.title}</h2>
                  <p className="text-white/60 font-sans mb-2">{selectedRole.location}</p>
                  <p className="text-white/60 font-sans">{selectedRole.type}</p>
                </div>
              </div>

              {/* Right Side: Scrollable Description */}
              <div className="w-full md:w-3/5 p-8 md:p-12 md:overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                <h3 className="font-display font-semibold text-2xl tracking-tight mb-4 text-gold">Role Description</h3>
                <p className="font-sans text-white/70 leading-relaxed mb-10 whitespace-pre-wrap">{selectedRole.description}</p>
                
                <h3 className="font-display font-semibold text-2xl tracking-tight mb-4 text-gold">Requirements</h3>
                <ul className="list-none space-y-4 mb-12">
                  {(() => {
                    let reqs = [];
                    try {
                      reqs = typeof selectedRole.requirements === 'string' ? JSON.parse(selectedRole.requirements) : selectedRole.requirements;
                    } catch(e) { 
                      if (typeof selectedRole.requirements === 'string') {
                        if (selectedRole.requirements.includes('\n')) {
                          reqs = selectedRole.requirements.split('\n').map((s: string) => s.trim()).filter(Boolean);
                        } else {
                          reqs = selectedRole.requirements.split(',').map((s: string) => s.trim()).filter(Boolean);
                        }
                      } else {
                        reqs = [];
                      }
                    }
                    return (Array.isArray(reqs) ? reqs : []).map((req: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-4 font-sans text-white/70">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ));
                  })()}
                </ul>
                
                <button 
                  onClick={() => setIsApplying(true)}
                  className="w-full group relative inline-flex justify-center items-center gap-4 bg-white text-background px-8 py-5 rounded-full font-bold uppercase tracking-wider overflow-hidden transition-transform hover:scale-[1.02]"
                >
                  <span className="relative z-10">Apply for this Position</span>
                  <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Application Form Modal */}
      <AnimatePresence>
        {selectedRole && isApplying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-background/80 backdrop-blur-xl"
          >
            {/* Modal Overlay Click to Close */}
            <div className="absolute inset-0" onClick={() => { setIsApplying(false); setSelectedRole(null); }} />

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-950/90 border border-white/10 rounded-[2rem] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] p-8 md:p-12 shadow-2xl z-10"
            >
              <button onClick={() => { setIsApplying(false); setSelectedRole(null); }} className="absolute top-6 right-6 z-20 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 rounded-full p-2">
                <X className="w-6 h-6" />
              </button>
              <button onClick={() => setIsApplying(false)} className="absolute top-8 left-8 z-20 text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest font-sans">
                ← Back
              </button>
              
              <div className="mt-8 mb-10 text-center">
                <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mb-2">Application Form</h2>
                <p className="text-white/50 font-sans tracking-wide uppercase text-sm">Applying for: <span className="text-gold">{selectedRole.title}</span></p>
              </div>

              <form className="flex flex-col gap-6" onSubmit={handleApplySubmit}>
                {submitStatus === 'success' && (
                  <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-4 py-3 rounded-xl text-center font-bold text-sm">
                    Application submitted successfully! We'll be in touch soon.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="bg-rose-500/20 text-rose-400 border border-rose-500/30 px-4 py-3 rounded-xl text-center font-bold text-sm">
                    Failed to submit application. Please try again.
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 font-sans">Full Name</label>
                    <input required value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans focus:outline-none focus:border-gold/50 transition-colors" placeholder="John Doe" disabled={submitStatus === 'submitting' || submitStatus === 'success'} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 font-sans">Email Address</label>
                    <input required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans focus:outline-none focus:border-gold/50 transition-colors" placeholder="john@example.com" disabled={submitStatus === 'submitting' || submitStatus === 'success'} />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-sans">Phone Number</label>
                  <input required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans focus:outline-none focus:border-gold/50 transition-colors" placeholder="+971 50 000 0000" disabled={submitStatus === 'submitting' || submitStatus === 'success'} />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-sans">Resume (PDF / DOCX)</label>
                  <div className="relative w-full border-2 border-dashed border-white/10 hover:border-gold/30 rounded-xl p-8 text-center bg-white/[0.02] transition-colors group cursor-pointer">
                    <input type="file" required onChange={(e) => { if (e.target.files && e.target.files[0]) setResumeFile(e.target.files[0]); }} accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" disabled={submitStatus === 'submitting' || submitStatus === 'success'} />
                    <Upload className={`w-8 h-8 transition-colors mx-auto mb-4 ${resumeFile ? 'text-gold' : 'text-white/30 group-hover:text-gold'}`} />
                    <p className="text-sm text-white/60 font-sans">
                      {resumeFile ? (
                        <span className="text-white font-bold">{resumeFile.name}</span>
                      ) : (
                        <><span className="text-white group-hover:text-gold transition-colors font-semibold">Click to upload</span> or drag and drop</>
                      )}
                    </p>
                    {!resumeFile && <p className="text-xs text-white/40 font-sans mt-2">Maximum file size: 5MB</p>}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-sans">Cover Letter / Message</label>
                  <textarea required value={formData.coverLetter} onChange={(e) => setFormData({...formData, coverLetter: e.target.value})} rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-sans focus:outline-none focus:border-gold/50 transition-colors resize-none" placeholder="Tell us why you're a perfect fit..." disabled={submitStatus === 'submitting' || submitStatus === 'success'} />
                </div>

                <button 
                  type="submit"
                  disabled={submitStatus === 'submitting' || submitStatus === 'success'}
                  className="w-full mt-4 group relative inline-flex justify-center items-center gap-4 bg-white text-background px-8 py-5 rounded-full font-bold uppercase tracking-wider overflow-hidden transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10">{submitStatus === 'submitting' ? 'Submitting...' : 'Submit Application'}</span>
                  {submitStatus !== 'submitting' && submitStatus !== 'success' && <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
