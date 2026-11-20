import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Support } from "@/components/landing/Support";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { SITE_SETTINGS } from "@/data/siteSettings";
import { submitStaticContactInquiry } from "@/lib/staticForms";
import { 
  MapPin, 
  Mail, 
  Phone, 
  Sparkles, 
  Check, 
  Copy, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Import premium background visual matching About page hero
import heroBg from "@/assets/process_handover.png";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { inquiry?: "residential" | "commercial" } => ({
    inquiry:
      search.inquiry === "residential" || search.inquiry === "commercial"
        ? search.inquiry
        : undefined,
  }),
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us | Tex & Turnkey Interiors" },
      {
        name: "description",
        content:
          "Get in touch with Tex & Turnkey Interiors LLC. Contact our Dubai Investment Park office for luxury fit-out, automated joinery, and low-voltage integration inquiries.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Syne:wght@500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
});

const INQUIRY_INTEREST_MAP: Record<"residential" | "commercial", string> = {
  residential: "Residential Private Consultation",
  commercial: "Hospitality & Commercial Turnkey Proposal",
};

function ContactPage() {
  const { inquiry } = Route.useSearch();

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(
    inquiry ? INQUIRY_INTEREST_MAP[inquiry] : "Bespoke Fit-Out & Joinery"
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (inquiry) {
      setInterest(INQUIRY_INTEREST_MAP[inquiry]);
      const formEl = document.getElementById("consultation-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [inquiry]);
  
  // Interactive UX States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  // Copy to Clipboard Utility
  const handleCopyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  // Static Site Settings (exported from production database)
  const corporateAddress = SITE_SETTINGS.office_address;
  const directEmail = SITE_SETTINGS.contact_email;
  const hotlineSupport = SITE_SETTINGS.contact_phone;
  const [simulatedTicketId, setSimulatedTicketId] = useState(
    () => `RES-${Math.floor(10000 + Math.random() * 90000)}`
  );

  // Form Submit Handler (client-side static handler)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    try {
      const result = await submitStaticContactInquiry(
        {
          name,
          email,
          phone,
          service_interest: interest,
          message,
        },
        "RES"
      );
      if (result.success) {
        setSimulatedTicketId(result.ticketId);
        setIsSubmitted(true);
        toast.success(`Consultation request recorded (${result.ticketId}).`);
      }
    } catch {
      toast.error("Unable to submit consultation request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
              alt="Tex & Turnkey Interiors luxury fit-out consultation"
              className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.1] scale-105 animate-[slowPan_20s_ease-in-out_infinite_alternate]"
            />
            {/* Standard dark overlay replacing the fading gradient */}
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
                <span>Contact Us</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tight mb-6 drop-shadow-2xl"
            >
              Get in <br />
              <span className="text-gold">Touch.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/60 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light"
            >
              Let us collaborate to realize your grand turnkey interior vision, bespoke woodwork, or highly automated luxury environments.
            </motion.p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Premium Split Interactive Contact Hub */}
      <section className="py-24 md:py-36 px-6 relative z-10 overflow-hidden bg-[#0a0f0d]">
        {/* Subtle Luxury Glow Mesh */}
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_60%)] rounded-full pointer-events-none -translate-y-1/2" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Column: Bento-Style Glassmorphic Corporate Information */}
            <div className="lg:col-span-5 space-y-10">
              
              {/* Intro Block */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-[0.2em] text-white/70">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Dubai Head Office</span>
                </div>
                
                <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white tracking-tight leading-[1.1]">
                  Connect With <br />
                  <span className="text-gold">Our Experts.</span>
                </h2>
                
                <p className="text-white/50 text-base leading-relaxed font-light">
                  Whether you are planning a high-end commercial headquarters, a luxury 5-star hotel lobby, or a bespoke smart villa, our engineering estimators and custom woodcarvers are ready to assist.
                </p>
              </div>

              {/* Bento Contact Information Cards */}
              <div className="grid grid-cols-1 gap-4">
                
                {/* 1. Address block */}
                <div className="p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-md flex gap-5 group hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 text-gold flex items-center justify-center shrink-0 shadow-lg relative z-10">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col relative z-10 mt-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2">Corporate Address</span>
                    <span className="text-white text-sm font-light leading-relaxed whitespace-pre-wrap">
                      {corporateAddress}
                    </span>
                  </div>
                </div>

                {/* 2. Email block */}
                <div className="p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-md flex items-center justify-between gap-4 group hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex gap-5 items-center relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 text-gold flex items-center justify-center shrink-0 shadow-lg">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-1.5">Direct Inquiry</span>
                      <span className="text-white text-sm font-light group-hover:text-gold transition-colors">
                        {directEmail}
                      </span>
                    </div>
                  </div>
                  {/* Interactive Copy Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopyToClipboard(directEmail, "EMAIL")}
                    className="w-10 h-10 rounded-full border border-white/10 bg-black/40 hover:border-gold hover:bg-gold hover:text-black text-white/70 transition-all duration-300 shrink-0 relative z-10"
                    title="Copy Email"
                  >
                    {copiedType === "EMAIL" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>

                {/* 3. Hotline block */}
                <div className="p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-md flex items-center justify-between gap-4 group hover:border-gold/30 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="flex gap-5 items-center relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-black/40 border border-white/10 text-gold flex items-center justify-center shrink-0 shadow-lg">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-1.5">Hotline Support</span>
                      <span className="text-white text-sm font-light group-hover:text-gold transition-colors">
                        {hotlineSupport}
                      </span>
                    </div>
                  </div>
                  {/* Interactive Copy Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopyToClipboard(hotlineSupport, "PHONE")}
                    className="w-10 h-10 rounded-full border border-white/10 bg-black/40 hover:border-gold hover:bg-gold hover:text-black text-white/70 transition-all duration-300 shrink-0 relative z-10"
                    title="Copy Phone"
                  >
                    {copiedType === "PHONE" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>

              </div>

              {/* Floating Copy Feedback Toast */}
              <AnimatePresence>
                {copiedType && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-black/80 backdrop-blur-xl border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 shadow-[0_10px_40px_rgba(212,175,55,0.15)]"
                  >
                    <Check className="w-4 h-4" />
                    <span>{copiedType === "EMAIL" ? "Email" : "Hotline"} Copied Securely.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Right Column: Ultra-Premium Consultation Portal & Success Confirmation Overlay */}
            <div id="consultation-form" className="lg:col-span-7 flex flex-col justify-stretch h-full scroll-mt-28">
              <div className="relative min-h-[600px] rounded-[2.5rem] border border-white/5 bg-white/[0.02] backdrop-blur-2xl shadow-2xl p-8 md:p-12 flex flex-col justify-center">
                
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div
                      key="contact-form"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full inline-block mb-6">
                          Exclusive Consultation
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-[1.1]">
                          Request a Portfolio Review
                        </h2>
                        <p className="text-white/50 text-sm font-light mt-3 leading-relaxed">
                          Provide your details below to schedule a private consultation with our Dubai engineering estimating directors. Fields marked with <span className="text-gold">*</span> are required.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* Name & Email Group */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col space-y-2">
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/50 font-bold">
                              Full Name <span className="text-gold">*</span>
                            </label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="e.g. Alexander Wright"
                              required
                              className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-light focus:outline-none focus:border-gold/50 focus:bg-white/[0.03] transition-all placeholder:text-white/20"
                            />
                          </div>

                          <div className="flex flex-col space-y-2">
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/50 font-bold">
                              Email Address <span className="text-gold">*</span>
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="e.g. alex@corporate.com"
                              required
                              className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-light focus:outline-none focus:border-gold/50 focus:bg-white/[0.03] transition-all placeholder:text-white/20"
                            />
                          </div>
                        </div>

                        {/* Telephone & Subsystem Interest Group */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="flex flex-col space-y-2">
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/50 font-bold">
                              Telephone / Whatsapp
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="e.g. +971 50 123 4567"
                              className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-light focus:outline-none focus:border-gold/50 focus:bg-white/[0.03] transition-all placeholder:text-white/20"
                            />
                          </div>

                          <div className="flex flex-col space-y-2">
                            <label className="text-[10px] uppercase tracking-[0.15em] text-white/50 font-bold">
                              Primary Interest
                            </label>
                            <div className="relative">
                              <select
                                value={interest}
                                onChange={(e) => setInterest(e.target.value)}
                                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-light focus:outline-none focus:border-gold/50 focus:bg-white/[0.03] transition-all appearance-none cursor-pointer"
                              >
                                <option value="Bespoke Fit-Out & Joinery" className="bg-[#0a0f0d] text-white">Bespoke Fit-Out & Joinery</option>
                                <option value="Residential Private Consultation" className="bg-[#0a0f0d] text-white">Residential Private Consultation</option>
                                <option value="Hospitality & Commercial Turnkey Proposal" className="bg-[#0a0f0d] text-white">Hospitality & Commercial Turnkey Proposal</option>
                                <option value="Smart Home Automation" className="bg-[#0a0f0d] text-white">Smart Home Automation</option>
                                <option value="Intelligent Building Control" className="bg-[#0a0f0d] text-white">Intelligent Building Control</option>
                                <option value="Indoor Air Quality Systems" className="bg-[#0a0f0d] text-white">Indoor Air Quality Systems</option>
                                <option value="Building Management Systems" className="bg-[#0a0f0d] text-white">Building Management Systems</option>
                                <option value="Extra Low Voltage (ELV) Systems" className="bg-[#0a0f0d] text-white">Extra Low Voltage (ELV) Systems</option>
                              </select>
                              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gold/50">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Project Scope/Message */}
                        <div className="flex flex-col space-y-2">
                          <label className="text-[10px] uppercase tracking-[0.15em] text-white/50 font-bold">
                            Brief Project Scope <span className="text-gold">*</span>
                          </label>
                          <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Please describe your luxury footprint, timeline, and specialized aesthetic requirements..."
                            required
                            rows={5}
                            className="bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-light focus:outline-none focus:border-gold/50 focus:bg-white/[0.03] transition-all resize-none placeholder:text-white/20"
                          />
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 flex justify-end">
                          <Button
                            type="submit"
                            disabled={isSubmitting || !name || !email || !message}
                            variant="default"
                            className="group h-14 rounded-full px-8 bg-white border border-transparent text-black hover:bg-transparent hover:border-gold hover:text-gold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] disabled:opacity-50 disabled:pointer-events-none"
                          >
                            {isSubmitting ? (
                              <>
                                <svg className="animate-spin h-4 w-4 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold">Processing</span>
                              </>
                            ) : (
                              <>
                                <span className="text-[11px] uppercase tracking-[0.2em] font-extrabold">Submit Request</span>
                                <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
                              </>
                            )}
                          </Button>
                        </div>

                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-ticket"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8 text-center flex flex-col items-center justify-center h-full min-h-[400px]"
                    >
                      <div className="w-20 h-20 rounded-[1.5rem] bg-gold/10 border border-gold/30 text-gold flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(212,175,55,0.15)] relative">
                        <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full" />
                        <CheckCircle2 className="w-10 h-10 relative z-10" />
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-display font-extrabold text-4xl text-white tracking-tight">
                          Request Received.
                        </h3>
                        <p className="text-white/50 text-base font-light max-w-sm mx-auto leading-relaxed">
                          Your private consultation request has been secured. An executive estimating director will contact you within 24 business hours.
                        </p>
                      </div>

                      {/* Luxury Concierge Ticket Stub */}
                      <div className="bg-black/60 border border-white/10 rounded-[2rem] p-8 w-full max-w-sm mx-auto text-left space-y-6 backdrop-blur-md relative overflow-hidden shadow-2xl">
                        {/* Background subtle neon bar */}
                        <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-gold via-[#e6c875] to-transparent" />
                        
                        <div className="flex justify-between items-center text-[10px] text-white/50 font-bold border-b border-white/10 pb-4 uppercase tracking-[0.2em]">
                          <span>Reservation ID</span>
                          <span className="text-gold font-bold">{simulatedTicketId}</span>
                        </div>

                        <div className="space-y-4 text-sm font-light text-white/70">
                          <div className="flex justify-between items-center">
                            <span className="uppercase tracking-wider text-[10px] font-bold text-white/40">Client</span>
                            <span className="text-white font-medium">{name}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="uppercase tracking-wider text-[10px] font-bold text-white/40">Inquiry Scope</span>
                            <span className="text-white/90 text-right">{interest}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="uppercase tracking-wider text-[10px] font-bold text-white/40">Status</span>
                            <span className="font-semibold text-gold flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                              <span>QUEUED</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <button
                          onClick={() => {
                            setIsSubmitted(false);
                            setName("");
                            setEmail("");
                            setPhone("");
                            setMessage("");
                          }}
                          className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 hover:text-white transition-colors"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </div>
      </section>

      <Support />

      <Footer />
    </main>
  );
}
