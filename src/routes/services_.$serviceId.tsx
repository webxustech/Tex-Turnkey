import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { submitStaticContactInquiry } from "@/lib/staticForms";
import {
  Wind,
  Compass,
  Hammer,
  Layers,
  Sofa,
  LayoutDashboard,
  Brush,
  Cpu,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  Phone,
  Mail,
  Send,
  Loader2,
  Calendar,
  Building2,
  Sparkles
} from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";

// Import premium images
import imgWindows from "@/assets/service_windows.png";
import imgDesign from "@/assets/service_design.png";
import imgJoinery from "@/assets/service_joinery.png";
import imgLeather from "@/assets/service_leather.png";
import imgFurnishings from "@/assets/service_furnishings.png";
import imgFurniture from "@/assets/service_furniture.png";
import imgWall from "@/assets/service_wall.png";
import imgArtistic from "@/assets/service_artistic.png";
import imgSmart from "@/assets/service_smart.png";

// Technical details data matching each serviceId
interface ServiceDetail {
  slug: string;
  icon: any;
  title: string;
  category: string;
  subtitle: string;
  desc: string;
  longDesc: string;
  bullets: string[];
  image: string;
  spotlight: string;
  specs: Record<string, string>;
  galleryCaption: string;
  processSteps: string[];
}

const serviceDetailsMap: Record<string, ServiceDetail> = {
  "window-systems": {
    slug: "window-systems",
    icon: Wind,
    title: "Window Systems",
    category: "Architectural Glazing",
    subtitle: "High-performance architectural glass",
    desc: "Acoustically insulated and thermally optimized low-emissivity window systems designed to frame breathtaking views in luxury hospitality and residential spaces while ensuring absolute climate control and tranquility.",
    longDesc: "Our high-performance architectural glass systems are engineered for the absolute elite. Utilizing double and triple-glazed low-emissivity glass structures with zero-tolerance aluminum frames, we deliver thermal efficiency and acoustic dampening to absolute luxury standards. Perfect for coastal estates, modern towers, and architectural masterpieces. Every installation is pressure-tested to withstand extreme conditions, offering uninterrupted, floor-to-ceiling panoramic views that seamlessly blur the boundary between indoor luxury and outdoor majesty without compromising on energy efficiency or serenity.",
    bullets: ["Thermal Performance", "Acoustic Insulation", "Minimalist Frames"],
    image: imgWindows,
    spotlight: "rgba(0, 229, 255, 0.12)",
    specs: {
      "U-Value": "0.8 W/m²K (Ultra-efficient)",
      "Acoustic Rating": "Up to 48 dB dampening",
      "Frame Profile": "Minimalist 20mm sightlines",
      "Wind Load Resistance": "Class 5 (Extreme)"
    },
    galleryCaption: "Panoramic glass facade fit-out overlooking the Dubai coastline.",
    processSteps: [
      "Site measurement & wind-load modeling",
      "Bespoke frame fabrication & glazing alignment",
      "White-glove pressure-tested installation"
    ]
  },
  "design-solutions": {
    slug: "design-solutions",
    icon: Compass,
    title: "Design Solutions",
    category: "Spatial Engineering",
    subtitle: "Spatial architecture & engineering",
    desc: "Translating designer drafts into pixel-perfect architectural execution plans, spatial planning, detailed shop drawings, and rigorous structural drafting to guarantee flawless implementation.",
    longDesc: "Where vision meets strict structural parameters. Our in-house engineering and spatial planning teams translate ambitious concepts into highly calibrated, zero-tolerance execution shop drawings. We resolve architectural clashes, optimize load coordinates, and value-engineer specification sheets before construction starts. By employing advanced BIM and 3D modeling, we provide our clients with total foresight and certainty, ensuring that the grandest of aesthetic visions are executed with mathematical precision, on time, and without compromise.",
    bullets: ["Spatial Layouts", "Execution Shop Drawings", "Value Engineering"],
    image: imgDesign,
    spotlight: "rgba(212, 175, 55, 0.12)",
    specs: {
      "Software Stack": "AutoCAD, Revit BIM, SolidWorks",
      "Precision Level": "Sub-millimeter clash detection",
      "Delivery Formats": "BIM Model L500, DWG, PDF Shop Drawings",
      "Turnaround": "Fast-tracked milestone modeling"
    },
    galleryCaption: "Calibrated 3D architectural shop drawing detail for lobby execution.",
    processSteps: [
      "Designer concept audit & clash analysis",
      "Calibrated CAD/BIM model draft creation",
      "Fully stamped coordinate shop drawings delivery"
    ]
  },
  "fit-out-and-joinery": {
    slug: "fit-out-and-joinery",
    icon: Hammer,
    title: "Fit-Out and Joinery",
    category: "Bespoke Joinery",
    subtitle: "Automated precision timbercraft",
    desc: "Masterful interior fit-outs and custom carpentry manufactured inside our automated 50,000 sq ft production facility, ensuring flawless detail, rapid execution speed, and unparalleled material quality.",
    longDesc: "Bespoke carpentry and millwork without limits. Operating out of our automated 50,000 sq ft production plant in Dubai, we utilize German 7-axis CNC routers and Italian edge-banders to manufacture precision fire-rated doors, fluted walnut panels, curved partitions, and master-crafted cabinetry with absolute speed and unmatched durability. Our master craftsmen select only the finest ethically sourced timber, meticulously grain-matching each veneer to create sweeping, continuous woodcapes that exude warmth, prestige, and timeless sophistication for the most demanding interior environments.",
    bullets: ["Bespoke Carpentry", "Dubai Manufacturing", "European CNC Precision"],
    image: imgJoinery,
    spotlight: "rgba(212, 175, 55, 0.25)",
    specs: {
      "Plant Capacity": "50,000 Sq Ft Dubai Industrial Hub",
      "Machinery Stack": "German Homag 7-Axis CNC, Italian Biesse",
      "Finishing Lab": "Dust-free polyurethane lacquer room",
      "Fire Rating": "Up to 120 minutes certified timber doors"
    },
    galleryCaption: "German 7-axis CNC milling machine precision-carving organic fluted walnut panels.",
    processSteps: [
      "Timber selection & grain-matching audit",
      "High-precision automated CNC fabrication",
      "Dust-free lacquer finishing & white-glove install"
    ]
  },
  "fabric-and-leather": {
    slug: "fabric-and-leather",
    icon: Layers,
    title: "Fabric & Leather",
    category: "Architectural Surfaces",
    subtitle: "Premium architectural surfaces",
    desc: "Exquisite in-house leathercrafting, padded acoustics, and custom-tailored luxury fabric cladding for heavy commercial doors, accent walls, and bespoke features that demand a tactile response.",
    longDesc: "Exquisite architectural surfaces tailored for spatial warmth. We source fine full-grain leather, nubuck, and linen textiles globally, crafting in-house padded acoustic wall panels, leather-clad heavy commercial doors, and bespoke upholstery details that elevate sensory luxury and acoustic integrity. From hand-stitched detailing inspired by haute couture to rigorous flame-retardant treatments for commercial safety, our soft-surface engineering transforms stark architectural forms into inviting, haptic masterpieces that guests and residents will instinctively want to touch.",
    bullets: ["Custom Leather Cladding", "Acoustic Wall Panels", "Luxury Textiles"],
    image: imgLeather,
    spotlight: "rgba(180, 220, 180, 0.12)",
    specs: {
      "Leather Source": "Full-grain aniline from Italian tanneries",
      "Acoustics": "NRC rating up to 0.85 (Exceptional)",
      "Stitching": "Hand-stitched heavy-duty linen thread",
      "Flame Retardancy": "Class A certified (BS5852 Compliance)"
    },
    galleryCaption: "Bespoke hand-stitched emerald green leather panels and wood trim.",
    processSteps: [
      "Material selection & texture board review",
      "In-house padding & hand-stretching craft",
      "Zero-clash wall dressing or door cladding integration"
    ]
  },
  "soft-furnishings": {
    slug: "soft-furnishings",
    icon: Sofa,
    title: "Soft Furnishings",
    category: "Luxury Textiles",
    subtitle: "Textures of comfort",
    desc: "Luxury carpets, custom drapery, motorized curtains, bespoke cushions, and specialized upholstery curated to bring sophisticated tactile warmth and dynamic light control to any space.",
    longDesc: "Tactile layers engineered for comfort. We design and install motorized circadian curtains, custom wool-blend carpets, and velvet upholstery coordinated in perfect harmony. Utilizing silent smart motors integrated into building automation loops, our drapery systems respond effortlessly to natural daylight cycles. Every fabric is hand-selected from heritage European mills, ensuring deep, rich hues and extraordinary durability. Whether it's a sprawling hotel lobby or an intimate master suite, our soft furnishings deliver an enveloping sense of luxury, softening acoustics and shaping the ambient mood.",
    bullets: ["Motorized Drapery", "Bespoke Carpets", "Premium Upholstery"],
    image: imgFurnishings,
    spotlight: "rgba(0, 229, 255, 0.10)",
    specs: {
      "Motor Automation": "Somfy RTS / KNX ultra-silent motors (<35dB)",
      "Carpet Density": "1200g/m² high-pile custom wool-silk blends",
      "Textiles": "Eco-certified organic linens, velvets, and satins",
      "Control Logic": "Circadian solar-tracking automation"
    },
    galleryCaption: "Motorized double-height linen drapery softly diffusing natural sunlight.",
    processSteps: [
      "Fabric selection & drapery motor spec analysis",
      "Custom weaving & precision motorized track build",
      "Automated control calibration & white-glove site setup"
    ]
  },
  "furniture": {
    slug: "furniture",
    icon: Sofa,
    title: "Furniture",
    category: "Contract Furniture",
    subtitle: "Loose & fixed luxury contract items",
    desc: "Custom-made luxury furniture engineered, manufactured, and value-optimized to match strict hotel standards and high-end residential footprints with uncompromising aesthetic appeal.",
    longDesc: "Bespoke contract furniture built for high-traffic grandeur. We engineer, manufacture, and value-optimize solid walnut tables, velvet dining chairs, premium credenzas, and integrated fixed seating modules to withstand rigorous hotel usage while retaining residential warmth. Our prototyping process involves rigorous ergonomic testing and structural stress analysis, ensuring that each piece not only looks like a sculptural work of art but provides supreme, lasting comfort. We bridge the gap between boutique design studio aesthetics and robust, industrial-grade longevity.",
    bullets: ["Luxury Contract Furniture", "Loose & Fixed Seating", "Value-Engineered Builds"],
    image: imgFurniture,
    spotlight: "rgba(212, 175, 55, 0.12)",
    specs: {
      "Wood Standard": "FSC-certified solid American Black Walnut & Oak",
      "Joint System": "Mortise-and-tenon with metal anchors",
      "Rub Count": "Upholstery rated >100,000 Martindale double rubs",
      "Compliance": "Hotel contract structural testing (EN 16139 L2)"
    },
    galleryCaption: "Solid walnut dining table with custom polished brass frame inlays.",
    processSteps: [
      "3D ergonomic modeling & load calibration",
      "Structural timber selection & CNC cutting",
      "Hand-assembly, finishing, and velvet upholstery integration"
    ]
  },
  "wall-dressing": {
    slug: "wall-dressing",
    icon: LayoutDashboard,
    title: "Wall Dressing",
    category: "Wall Paneling",
    subtitle: "Vertical architectural statements",
    desc: "Sophisticated wood veneer paneling, bespoke designer wallpapers, fabric-wrapped acoustic partitions, and high-end room dividers that transform ordinary walls into striking visual narratives.",
    longDesc: "Transforming vertical space into stunning visual and acoustic statements. We manufacture and install floor-to-ceiling wood veneer paneling, integrated warm LED backlight channels, fabric-wrapped acoustic partitions, and luxury designer wallpapers with zero-tolerance gap alignment. Our wall dressings are designed to play with shadow and light, adding profound depth and architectural interest to flat surfaces. From rare, book-matched exotic woods to custom-milled metallic accents, we curate vertical landscapes that define the entire character and acoustic profile of a room.",
    bullets: ["Wood Veneer Paneling", "Acoustic Partitions", "Premium Wallpapers"],
    image: imgWall,
    spotlight: "rgba(180, 220, 180, 0.12)",
    specs: {
      "Veneer Types": "Book-matched Walnut, Rift Oak, Figured Eucalyptus",
      "Backlight Channel": "Recessed micro-aluminum profiles with COB LEDs",
      "Acoustics": "Integrated class A absorber cores behind fabric",
      "System Type": "Floating hook-on panel alignment (hidden hardware)"
    },
    galleryCaption: "Warm LED backlit fluted walnut wood wall dressing in a modern bedroom.",
    processSteps: [
      "Laser site measurement & veneer matching selection",
      "Aluminum anchor rails installation & LED wiring setup",
      "Floating wood veneer panels mounting & micro-gap calibration"
    ]
  },
  "artistic-finishes": {
    slug: "artistic-finishes",
    icon: Brush,
    title: "Artistic Finishes",
    category: "Artisanal Textures",
    subtitle: "Decorative micro-cementing & plastering",
    desc: "Exquisite decorative plastering, custom metallic paint texturing, micro-cementing, and bespoke artistic mock-ups handled by specialized in-house craftsmen to give your walls an exclusive, artisanal signature.",
    longDesc: "The absolute height of artisanal wall styling. Handled exclusively by our specialized in-house master plasterers, we apply exquisite Venetian stucco, micro-cement overlays, custom metallic paints, and gold-leaf veins to create rich, textured architectural backdrops that feel alive. Each surface is meticulously layered, burnished, and polished by hand, ensuring that no two walls are ever exactly alike. These living textures respond dynamically to ambient lighting, offering a deep, luxurious luster that elevates the entire spatial experience far beyond conventional paint or cladding.",
    bullets: ["Decorative Plastering", "Micro-Cement Finishes", "Custom Paint Textures"],
    image: imgArtistic,
    spotlight: "rgba(212, 175, 55, 0.15)",
    specs: {
      "Stucco Type": "Lime-based slaked Venetian grassello (breathable)",
      "Micro-Cement": "High-resistance mineral overlays (waterproof)",
      "Vein Detail": "Hand-burnished 24k gold leaf or metallic paste",
      "Coatings": "Up to 7 layers burnished to a high marble sheen"
    },
    galleryCaption: "Decorative Venetian stucco wall detailing showing rich slaked marble shine.",
    processSteps: [
      "Base wall preparation & mineral primers coating",
      "Multi-layer hand plastering & burnishing texture build",
      "Protective natural waxing & gold vein embellishment"
    ]
  },
  "smart-home-technology": {
    slug: "smart-home-technology",
    icon: Cpu,
    title: "Smart Home Technology",
    category: "Building Automation",
    subtitle: "Intelligent low-voltage integrations",
    desc: "Sleek environmental automation, circadian light scheduling, automated window systems, and integrated climate controls coordinated seamlessly to provide effortless, invisible control over your luxury estate.",
    longDesc: "Pioneering the future of automated luxury living. We unify low-voltage electrical systems, human-centric lighting grids, motorized window facades, and multi-zone smart climate systems into a responsive glass terminal. Coordinated in perfect synergy with in-house bespoke cabinetry to keep all technology entirely invisible. Our smart integrations learn from your habits, anticipating your needs to create the perfect ambiance before you even ask. With military-grade network security and intuitive, flush-mounted tactile keypads, we deliver a frictionless living experience where the environment adapts intuitively to you.",
    bullets: ["Circadian Lighting", "Low-Voltage Infrastructure", "Climate Automation"],
    image: imgSmart,
    spotlight: "rgba(0, 229, 255, 0.12)",
    specs: {
      "Automation standard": "KNX international standard bus protocol",
      "Light System": "Circadian human-centric DALI dimming grids",
      "User Terminal": "Matte glass capacitive keypads & iPad integration",
      "Server rack": "Private VLAN infrastructure with remote diagnostics"
    },
    galleryCaption: "Sleek environmental control panel glowing softly on a fluted walnut wall.",
    processSteps: [
      "System topology layout & low-voltage wiring draft",
      "DALI/KNX controller assembly & program loading",
      "Tactile control keypads installation & automation loop tuning"
    ]
  }
};

export const Route = createFileRoute("/services_/$serviceId")({
  component: ServiceDetailsPage,
});

function ServiceDetailsPage() {
  const { serviceId } = Route.useParams();
  const service = serviceDetailsMap[serviceId];

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle submit (client-side static handler)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const result = await submitStaticContactInquiry(
        {
          name: formData.name,
          email: formData.email,
          phone: formData.company,
          service_interest: service.title,
          message: formData.message,
        },
        "TT-SRV"
      );

      if (result.success) {
        setSubmitSuccess(true);
        setTicketNumber(result.ticketId);
        toast.success("Service inquiry received! Our team will be in touch shortly.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Unable to process inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // If service ID is invalid
  if (!service) {
    return (
      <main className="min-h-screen bg-[#050807] text-[#f4f7f6] pt-0">
        <Header />
        <section className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
          <HelpCircle className="w-16 h-16 text-gold/60 mb-6 animate-pulse" />
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight mb-4">
            Service Profile Not Found
          </h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-md mb-8 font-sans">
            The spatial capabilities profile you're looking for doesn't exist or is currently undergoing calibration.
          </p>
          <LinkButton to="/services" variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span>Return to Services</span>
          </LinkButton>
        </section>
        <Footer />
      </main>
    );
  }

  const ServiceIcon = service.icon;

  return (
    <main className="min-h-screen bg-[#050807] text-[#f4f7f6] pt-0">
      <Header />

      {/* SECTION 1: Subpage Hero (Flat top-bleed, side-gapped, responsive curve) */}
      <section className="w-full bg-transparent px-4 md:px-6 pt-0 pb-0 relative z-20">
        <div className="relative w-full h-[52vh] md:h-[62vh] rounded-b-[2.5rem] overflow-hidden flex items-center justify-center shadow-xl">
          {/* Full bleed background image inside the container */}
          <div className="absolute inset-0 z-0">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover filter brightness-[0.70] contrast-[1.02]"
            />
            <div className="absolute inset-0 bg-black/60 z-[1]" />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-10 px-6 mt-16">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl text-white leading-[0.95] mb-6"
            >
              {service.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gold bg-emerald-950/60 border border-gold/25 rounded-full px-5 py-2 backdrop-blur-sm shadow-md">
                <Link to="/" className="text-white/60 hover:text-white transition-colors">Home</Link>
                <span className="text-gold/40">•</span>
                <Link to="/services" className="text-white/60 hover:text-white transition-colors">Services</Link>
                <span className="text-gold/40">•</span>
                <span className="text-white">{service.title}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Master Detail Content (Asymmetrical 2 columns grid) */}
      <section className="py-24 md:py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Back button link */}
          <div className="mb-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold/80 hover:text-gold transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to all services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Rich Descriptions, Gallery showcase, process steps */}
            <div className="lg:col-span-7 space-y-12">
              
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-gold">
                    <ServiceIcon className="w-6 h-6" />
                  </div>
                  <span className="text-gold font-bold tracking-widest text-xs uppercase">
                    {service.category}
                  </span>
                </div>

                <h2 className="font-display font-bold text-3xl md:text-4.5xl leading-tight text-white">
                  Bespoke {service.title} <br />
                  <span className="text-gold">Engineered Without Limits.</span>
                </h2>

                <p className="text-sm md:text-base text-[#f4f7f6]/95 leading-relaxed font-sans">
                  {service.longDesc}
                </p>
              </div>

              {/* High-Fidelity Gallery/Render card */}
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer bg-black">
                <img
                  src={service.image}
                  alt={service.galleryCaption}
                  className="w-full h-full object-cover scale-100 group-hover:scale-103 transition-transform duration-[1500ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent z-[1]" />
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1.5 block">
                    Bespoke Handover Detail
                  </span>
                  <p className="text-xs font-semibold text-white/90 leading-normal font-sans">
                    {service.galleryCaption}
                  </p>
                </div>
              </div>

              {/* Spatial execution milestones */}
              <div className="space-y-6">
                <h3 className="font-display font-bold text-xl md:text-2xl text-white">
                  Spatial Execution Milestones
                </h3>
                
                <div className="space-y-4">
                  {service.processSteps.map((stepText, idx) => (
                    <div key={idx} className="flex gap-4 p-5 rounded-2xl border border-white/5 bg-[#0b0e0d]/50 backdrop-blur-sm items-start">
                      <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center font-display font-bold text-xs text-gold shrink-0 mt-0.5">
                        0{idx + 1}
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-sans pt-0.5">
                        {stepText}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Spec cards & Form stubs */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Technical specifications panel */}
              <SpotlightCard
                className="glass p-6 md:p-8 rounded-[2.5rem] border border-white/10 shadow-xl"
                spotlightColor={service.spotlight}
              >
                <h3 className="font-display font-bold text-lg text-white border-b border-white/5 pb-4 mb-5">
                  Technical Specifications
                </h3>

                <div className="space-y-4">
                  {Object.entries(service.specs).map(([label, val]) => (
                    <div key={label} className="flex justify-between items-center text-xs border-b border-white/5 pb-3">
                      <span className="text-white/70 font-sans">{label}</span>
                      <span className="font-bold text-white tracking-wide text-right pl-4">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.bullets.map((b) => (
                    <span key={b} className="text-[9px] font-bold uppercase tracking-wider text-gold bg-[#0c241e]/50 border border-gold/20 px-2.5 py-1 rounded-full">
                      {b}
                    </span>
                  ))}
                </div>
              </SpotlightCard>

              {/* Consultation request interactive card */}
              <SpotlightCard
                className="glass p-6 md:p-8 rounded-[2.5rem] border border-white/10 shadow-xl relative overflow-hidden"
                spotlightColor="rgba(16, 185, 129, 0.1)"
              >
                <AnimatePresence mode="wait">
                  {!submitSuccess ? (
                    <motion.div
                      key="form-panel"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-5"
                    >
                      <div>
                        <span className="text-[9px] font-bold tracking-widest uppercase text-gold block mb-1">
                          Direct Sourcing Portal
                        </span>
                        <h3 className="font-display font-bold text-xl text-white">
                          Inquire About {service.title}
                        </h3>
                        <p className="text-xs text-muted-foreground font-sans mt-1">
                          Our engineers will review your spatial criteria and respond within 4 business hours.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1">
                          <label htmlFor="name" className="text-[9px] font-bold uppercase tracking-wider text-white/80 pl-1">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full text-xs bg-[#0b0e0d]/90 border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="email" className="text-[9px] font-bold uppercase tracking-wider text-white/80 pl-1">
                            Your Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@company.com"
                            className="w-full text-xs bg-[#0b0e0d]/90 border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="company" className="text-[9px] font-bold uppercase tracking-wider text-white/80 pl-1">
                            Company or Project
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Palm Jumeirah Villa"
                            className="w-full text-xs bg-[#0b0e0d]/90 border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="message" className="text-[9px] font-bold uppercase tracking-wider text-white/80 pl-1">
                            Spatial Criteria / Message *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={3}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your design plans, dimensional parameters, or fire-rating criteria..."
                            className="w-full text-xs bg-[#0b0e0d]/90 border border-white/10 focus:border-gold rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none transition-all resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          variant="default"
                          className="w-full text-xs uppercase tracking-widest"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-background mr-2" />
                              <span>Validating Criteria...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5 text-background mr-2" />
                              <span>Request a Consultation</span>
                            </>
                          )}
                        </Button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-stub"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="text-center py-6 px-2 space-y-5"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle className="w-6 h-6 animate-pulse" />
                      </div>
                      
                      <div>
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">
                          Inquiry Transmitted
                        </span>
                        <h4 className="font-display font-bold text-xl text-white">
                          Calibration Ticket Issued
                        </h4>
                        <p className="text-xs text-muted-foreground font-sans mt-2 leading-relaxed">
                          Your spatial requirements are logged under coordinate ticket **{ticketNumber}**. An interior engineer will respond shortly.
                        </p>
                      </div>

                      {/* Ticket slip styling */}
                      <div className="bg-[#0b0e0d] border border-white/5 rounded-2xl p-4 font-mono text-[10px] text-[#f4f7f6]/80 text-left space-y-2 relative overflow-hidden shadow-inner">
                        <div className="absolute top-0 right-0 w-12 h-12 bg-gold/5 rounded-full blur-xl pointer-events-none" />
                        <div className="flex justify-between border-b border-white/5 pb-2">
                          <span className="text-white/70">TICKET REF:</span>
                          <span className="text-gold font-bold">{ticketNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/70">SERVICE:</span>
                          <span className="text-white uppercase font-bold">{service.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/70">RECIPIENT:</span>
                          <span className="text-white font-bold">{formData.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/70">RESPONSE GUARANTEE:</span>
                          <span className="text-emerald-400 font-bold">&lt; 4 HOURS</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
