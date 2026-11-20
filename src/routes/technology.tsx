import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { 
  ArrowUpRight, 
  Sparkles, 
  Cpu, 
  Terminal, 
  Sliders, 
  Activity, 
  Zap, 
  Shield, 
  SlidersHorizontal,
  Volume2, 
  Award,
  Sun,
  Wind,
  CheckCircle,
  AlertCircle
} from "lucide-react";

// Import premium background visual matching About page hero
import imgInterior from "@/assets/turnkey_frames/frame_0106.webp";

// Import bespoke high-fidelity images for 6 capabilities
import imgHome from "@/assets/technology_home_automation.png";
import imgLighting from "@/assets/technology_building_control.png";
import imgAir from "@/assets/technology_air_quality.png";
import imgControl from "@/assets/technology_guest_room.png";
import imgBms from "@/assets/technology_bms.png";
import imgSecurity from "@/assets/technology_elv_systems.png";

export const Route = createFileRoute("/technology")({
  component: TechnologyPage,
  head: () => ({
    meta: [
      { title: "Smart Technology, Tex & Turnkey Interiors" },
      {
        name: "description",
        content:
          "Discover the state-of-the-art building automation, circadian lighting control, guest room systems, indoor air systems, and extra-low-voltage engineering integrated by Tex & Turnkey Interiors LLC.",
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

interface TechCapability {
  title: string;
  category: string;
  icon: any;
  image: string;
  desc: string;
  telemetry: { label: string; value: string }[];
  terminalLogs: string[];
}

const techCapabilities: TechCapability[] = [
  {
    title: "Home Automation",
    category: "Residential Systems",
    icon: Cpu,
    image: imgHome,
    desc: "Seamless control of lighting, climate, shading, and multimedia systems for enhanced comfort, and convenience.",
    telemetry: [
      { label: "Circadian Sync", value: "68% (Optimal)" },
      { label: "Climate Setpoint", value: "21.5°C" },
      { label: "Multimedia Nodes", value: "Connected" }
    ],
    terminalLogs: [
      "[SYS] Home Automation core loaded.",
      "[KNX-HOME] Azimuth shading activated (angles set to 45°).",
      "[MULTIMEDIA] Fiber nodes online, low-latency audio sync active.",
      "[SYS] Multi-zone smart climate loop operating in ECO-comfort mode."
    ]
  },
  {
    title: "Intelligent Building Control",
    category: "Lighting & Dynamics",
    icon: Sun,
    image: imgLighting,
    desc: "Advanced lighting control systems including human-centric lighting, daylight harvesting, and occupancy-based automation.",
    telemetry: [
      { label: "Ambient Lighting", value: "420 Lux" },
      { label: "Daylight Harvesting", value: "Active" },
      { label: "DALI Drivers Status", value: "100% Calibrated" }
    ],
    terminalLogs: [
      "[LIGHT] Intelligent Building Controller broadcast active.",
      "[DALI-BUS] Circadian schedule loaded: Peak daylight harvest mode.",
      "[OCCUPANCY] Lobby node 14 detects presence; executing cross-fade...",
      "[LIGHT] Micro-lux sensor feedback calibrated within range (+/- 5%)."
    ]
  },
  {
    title: "Indoor Air Quality",
    category: "Wellness Engineering",
    icon: Wind,
    image: imgAir,
    desc: "Solutions to monitor, analyze, and improve air quality for healthier and more productive indoor environments.",
    telemetry: [
      { label: "PM2.5 Count", value: "4.2 μg/m³ (Excellent)" },
      { label: "VOC Index", value: "12 AQI" },
      { label: "Fresh Air Flow", value: "480 CFM" }
    ],
    terminalLogs: [
      "[AQI] Air Quality indexers initialized successfully.",
      "[WELLNESS] Carbon particulate PM2.5 checks clear (4.2 μg/m³).",
      "[HVAC-INLINE] Air scrubbers active at low-noise ECO frequency.",
      "[SENSORS] Fresh air supply cycles adjusted based on CO2 density."
    ]
  },
  {
    title: "Guest Room Management System",
    category: "Hospitality Systems",
    icon: Sliders,
    image: imgControl,
    desc: "Integrated solutions for lighting, HVAC, access, and guest controls tailored to the luxury hospitality industry.",
    telemetry: [
      { label: "Keyless GRMS", value: "Secure Authorized" },
      { label: "Energy Efficiency Mode", value: "Deep ECO active" },
      { label: "Welcome Profiles", value: "Pre-set Loaded" }
    ],
    terminalLogs: [
      "[GRMS-HOTEL] Guest Room core initialized.",
      "[DOOR-LOCK] Secure keyless entry protocol online via isolated hotel VLAN.",
      "[THERMOSTAT] Room set to standby ECO mode (saving 18.2% energy).",
      "[SYS] Welcome lighting sequence mapped to curtain shading triggers."
    ]
  },
  {
    title: "Building Management System",
    category: "BMS Automation",
    icon: Activity,
    image: imgBms,
    desc: "Centralized monitoring and control of HVAC, energy, water, and safety systems for optimized building performance.",
    telemetry: [
      { label: "Chiller Efficiency", value: "3.8 COP" },
      { label: "Central Loop Pump", value: "1.2 L/s Flow" },
      { label: "Modbus Registers", value: "Active Polling" }
    ],
    terminalLogs: [
      "[BMS-CENTRAL] central server system poll initialized.",
      "[MODBUS] Central loops responding in tolerance (< 15ms).",
      "[ENERGY-SAVING] Chiller staging sequence optimized based on load.",
      "[SYS] Fire & safety loops monitored - status: 100% operational."
    ]
  },
  {
    title: "ELV Systems",
    category: "Security & Infrastructure",
    icon: Shield,
    image: imgSecurity,
    desc: "Design and integration of extra low voltage systems including access control, CCTV, intercom, and structured cabling.",
    telemetry: [
      { label: "Security CCTV Link", value: "1080p Live Feed" },
      { label: "Structured Cabling", value: "10Gbps Fiber Backbone" },
      { label: "Access Gateways", value: "Secure Online" }
    ],
    terminalLogs: [
      "[ELV-SECURE] Security backbone online.",
      "[CCTV-IP] Isolated cameras streaming on private VLAN.",
      "[FIBER] Core uplink link checks: 10Gbps operational latency < 1ms.",
      "[DOOR-LOCKS] Mag-locks and biometrics polling: All loops active."
    ]
  },
];

function TechnologyPage() {
  const [activeTab, setActiveTab] = useState(0);
  const capabilities = techCapabilities;

  return (
    <main className="min-h-screen bg-[#050807] text-[#f4f7f6] pt-0">
      <Header />

      {/* SECTION 1: Subpage Hero Section (Exact copy of About page background UI/UX: flat top-bleed, transparent side gaps) */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[52vh] md:h-[62vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
          {/* Full bleed background image inside the container */}
          <div className="absolute inset-0 z-0">
            <img
              src={imgHome}
              alt="Tex & Turnkey Interiors interior technology joinery"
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
              Smart <span className="text-gold">Technology.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-6 font-sans"
            >
              Pioneering intelligent low-voltage engineering and automated spatial environments inside our world-class interior fit-outs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold bg-emerald-950/60 border border-gold/25 rounded-full px-5 py-2 backdrop-blur-sm shadow-md">
                <a href="/" className="text-white/60 hover:text-white transition-colors">Home</a>
                <span className="text-gold/40">•</span>
                <span className="text-white">Technology</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Advanced Interactive Telemetry Dashboard (Completely redesigned UI/UX showcase) */}
      <section className="py-24 md:py-36 px-6 relative z-10 border-b border-white/5 overflow-hidden">
        {/* Glow vector backdrops */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#0c241e]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-20">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="md:col-span-7"
            >
              <div className="flex items-center gap-2 text-[10px] uppercase font-semibold text-gold tracking-widest mb-4">
                <Sparkles className="w-4 h-4" />
                <span>KNX & ELV Engineered Hub</span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.02] text-white">
                INTELLIGENT HARDWARE. <br />
                CENTRALIZED CONTROLS. <br />
                <span className="text-gold">BEYOND EXPECTATIONS.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="md:col-span-5 text-muted-foreground text-sm md:text-base leading-relaxed md:pt-12 font-sans"
            >
              Modern space orchestration is an invisible art form. We unify heavy duty low-voltage circuits, circadian lighting scripts, and fresh air sensors into cohesive, responsive glass-clad terminals, delivering pixel-perfect command with zero visual clutter.
            </motion.div>
          </div>

          {/* Master-Detail Interactive Low-Voltage HUD Console */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Master tab list (Left Column) */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-start">
              <div className="text-xs uppercase tracking-widest text-[#f4f7f6]/40 font-bold mb-2 pl-2">
                Select Low-Voltage Subsystem
              </div>
              
              {capabilities.map((cap, index) => {
                const IconComponent = cap.icon;
                const isActive = activeTab === index;
                
                return (
                  <motion.button
                    key={cap.title}
                    onClick={() => setActiveTab(index)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full text-left p-5 md:p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                      isActive 
                        ? "bg-gradient-to-r from-[#0c241e] to-[#061411] border-[#d4af37]/40 shadow-xl shadow-[#0c241e]/10" 
                        : "bg-[#0b0e0d] border-white/5 hover:border-white/10 hover:bg-[#0f1311]"
                    }`}
                  >
                    {/* Background glow node on active */}
                    {isActive && (
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(212,175,55,0.06),transparent_60%)]" />
                    )}

                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        isActive ? "bg-gold text-background" : "bg-white/5 text-gold group-hover:bg-white/10"
                      }`}>
                        {typeof IconComponent === "string" ? (
                          <div className="w-5.5 h-5.5 flex items-center justify-center text-current" dangerouslySetInnerHTML={{ __html: IconComponent }} />
                        ) : (
                          <IconComponent className="w-5.5 h-5.5" />
                        )}
                      </div>
                      
                      <div className="flex flex-col">
                        <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                          isActive ? "text-gold/80" : "text-white/70"
                        }`}>
                          {cap.category}
                        </span>
                        <span className={`font-display font-bold text-base md:text-lg tracking-tight mt-0.5 transition-colors duration-300 ${
                          isActive ? "text-white" : "text-white/80 group-hover:text-white"
                        }`}>
                          {cap.title}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 relative z-10">
                      {/* Active Status Pulse */}
                      {isActive && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/20 text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Online</span>
                        </div>
                      )}
                      
                      <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? "text-gold translate-x-0.5 -translate-y-0.5" : "text-white/20 group-hover:text-white/60"
                      }`} />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Immersive Glassmorphic Screen detail panel (Right Column) */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 rounded-3xl border border-white/10 bg-[#070b09]/80 backdrop-blur-md shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden">
                
                {/* Visual backdrop visual frame */}
                <div className="absolute inset-0 z-0">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeTab}
                      src={capabilities[activeTab]?.image}
                      alt={capabilities[activeTab]?.title}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 0.85, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full object-cover filter contrast-[1.02]"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050807]/95 via-[#050807]/20 to-transparent z-[1]" />
                </div>

                {/* Top Subtle Status Block */}
                <div className="relative z-10 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-[9px] font-bold text-emerald-400 uppercase tracking-widest backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>System Status: Online</span>
                  </div>
                  <div className="text-[9px] font-bold uppercase tracking-widest text-gold bg-black/40 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    Latency: 2ms
                  </div>
                </div>

                {/* Subsystem Details & Description aligned at the bottom to make background picture more visible */}
                <div className="relative z-10 mt-auto pt-28 space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold bg-black/50 border border-gold/20 px-3 py-1 rounded-full backdrop-blur-sm font-sans">
                      {capabilities[activeTab]?.category}
                    </span>
                    <h3 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                      {capabilities[activeTab]?.title}
                    </h3>
                  </div>
                  
                  <p className="text-sm md:text-base text-[#f4f7f6]/90 font-sans leading-relaxed max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                    {capabilities[activeTab]?.desc}
                  </p>
                  
                  {/* Integrated features tags */}
                  <div className="flex flex-wrap gap-2 pt-1 font-sans">
                    <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-xl bg-[#0c241e]/80 border border-gold/20 text-gold backdrop-blur-sm shadow-md">
                      KNX Integrated
                    </span>
                    <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-white/80 backdrop-blur-sm shadow-md">
                      100% In-House
                    </span>
                    <span className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/25 text-emerald-400 backdrop-blur-sm shadow-md">
                      Zero-Latency
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 3: Technology Integration Showcase (Widescreen Spotlight with neon accent grid) */}
      <section className="py-28 md:py-36 px-6 bg-background relative z-10 overflow-hidden">
        {/* Ambient mesh glow grid */}
        <div className="absolute inset-0 bg-[#0c241e]/5 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-1/2 space-y-6"
            >
              <div className="flex items-center gap-2 text-[10px] uppercase font-semibold text-gold tracking-widest">
                <Cpu className="w-4.5 h-4.5 text-gold" />
                <span>Integrated Engineering</span>
              </div>

              <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight text-white">
                Low-Voltage Backbone. <br />
                Crafted to <span className="text-gold">Disappear.</span>
              </h2>

              <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-sans">
                Smart home capabilities are most impactful when they are entirely invisible. We route fiber-optic structured cabling, integrate environmental nodes, and coordinate guest keyless panels in flawless synergy with bespoke wooden frames and millwork hand-carved in our 50,000 sq ft workshop.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0b0e0d]/80 backdrop-blur-sm flex flex-col justify-center">
                  <span className="font-display font-bold text-3xl text-gold mb-1">0ms</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/80 font-bold font-sans">Tactile System Latency</span>
                </div>
                <div className="p-5 rounded-2xl border border-white/5 bg-[#0b0e0d]/80 backdrop-blur-sm flex flex-col justify-center">
                  <span className="font-display font-bold text-3xl text-gold mb-1">100%</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/80 font-bold font-sans">Circadian Lighting Sync</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <img
                  src={imgInterior}
                  alt="Spotlight Joinery Precision"
                  className="w-full h-full object-cover filter contrast-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-[1]" />
                
                {/* Float Badge */}
                <div className="absolute bottom-6 left-6 z-10 bg-black/60 backdrop-blur-md border border-white/10 p-5 rounded-2xl max-w-xs">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-gold mb-1.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Smart Integration</span>
                  </div>
                  <p className="text-xs font-semibold text-white/90 leading-relaxed font-sans">
                    KNX automation coordinated with motorized low-emissivity glass facades and hand-veneered panels.
                  </p>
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
