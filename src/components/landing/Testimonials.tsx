import { AnimatedTestimonials } from "@/components/blocks/animated-testimonials";
import websiteBg from "@/assets/website-background.png";

export function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Marcus Henderson",
      role: "Director of Development",
      company: "Emaar Hospitality Group",
      content:
        "Tex & Turnkey Interiors delivered 120 guestrooms and lobby corridors for our luxury resort project. Their automated 50,000 sq ft factory pre-fabricated all wood panelling and bespoke joinery items to flawless 98.5% CNC precision. Managing the costing, procurement, and site fit-out internally, they completely de-risked our timeline and met our SLA goals on budget.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Zara Al-Mansoori",
      role: "Private Villa Owner",
      company: "Dubai Hills Estate",
      content:
        "For our bespoke luxury estate, we required museum-grade woodwork and custom-fit dressing rooms. The spatial engineering team at Tex & Turnkey Interiors translated our complex architectural drawings into perfect millwork assemblies. Their white-glove installation and attention to grain matching are the absolute pinnacle of luxury fit-out in the region.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "David Sterling",
      role: "Chief Operating Officer",
      company: "Sterling & Co. Capital",
      content:
        "Value engineering without compromising premium aesthetic is rare. Tex & Turnkey Interiors's estimation team audited our workspace pricing sheets, restructured procurement lanes, and fabricated the entire joinery package locally in Dubai. They met our corporate schedule effortlessly, delivering a striking executive headquarter that inspires our team daily.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
    },
  ];

  return (
    <div 
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${websiteBg})` }}
    >
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative z-10">
        <AnimatedTestimonials
          className="!bg-transparent"
          title="Trusted by the Discerning"
          subtitle="What luxury developers, private estate owners, and corporate partners say about our uncompromising automated woodcraft and structural fit-out standards."
          badgeText="Testimonials"
          testimonials={reviews}
        />
      </div>
    </div>
  );
}
