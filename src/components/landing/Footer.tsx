import { Link } from "@tanstack/react-router";
import { SITE_SETTINGS } from "@/data/siteSettings";
// Import a luxury interior image from the gallery
import footerImage from "@/assets/gallary-images/12 2.jpeg";

export function Footer() {
  const socialLinks: Record<string, string> = SITE_SETTINGS as unknown as Record<string, string>;

  const socials = [
    { label: "Instagram", key: "social_instagram" },
    { label: "LinkedIn", key: "social_linkedin" },
    { label: "TikTok", key: "social_tiktok" },
    { label: "Twitter/X", key: "social_twitter" },
    { label: "Youtube", key: "social_youtube" },
  ];

  return (
    <footer className="relative bg-background text-foreground pt-24 pb-12 px-6 lg:px-16 border-t border-white/5 overflow-hidden">
      <div className="max-w-[1500px] mx-auto">
        
        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-16 lg:mb-20 items-center">
          {/* Left: Engagement copy */}
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-display font-medium leading-[1.1] tracking-tight mb-8">
              <span className="text-white">Engage with Us in<br/></span>
              <span className="text-gold italic">Conversation.</span>
            </h2>
            <p className="text-white/60 font-sans font-light text-base md:text-lg leading-relaxed max-w-xl">
              In a global world based on communication, a brand must look beyond its borders, open up to new experiences, and dare to be different. Meeting the brightest minds of one's time is the most effective way to nurture creativity.
            </p>
          </div>

          {/* Right: Rounded Image */}
          <div className="w-full flex justify-end">
            <div className="w-full lg:w-[95%] aspect-[16/9] md:aspect-[21/9] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={footerImage} 
                alt="Tex & Turnkey Luxury Interior" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-20">
          {/* Left Grid: Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-16">
            {/* Explore Column */}
            <div className="order-1">
              <h4 className="font-sans font-medium text-white text-lg mb-8">Explore</h4>
              <ul className="space-y-4 font-sans font-light text-white/60 text-sm md:text-base">
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Sector Column */}
            <div className="order-2">
              <h4 className="font-sans font-medium text-white text-lg mb-8">Sector</h4>
              <ul className="space-y-4 font-sans font-light text-white/60 text-sm md:text-base">
                <li><a href="/about#residential" className="hover:text-white transition-colors">Residential</a></li>
                <li><a href="/about#commercial" className="hover:text-white transition-colors">Commercial</a></li>
                <li><a href="/about#hospitality" className="hover:text-white transition-colors">Hospitality</a></li>
                <li><a href="/about#transport" className="hover:text-white transition-colors">Transport</a></li>
                <li><a href="/about#mixed-use" className="hover:text-white transition-colors">Mixed-use</a></li>
              </ul>
            </div>

            {/* Social Media Column */}
            <div className="order-3">
              <h4 className="font-sans font-medium text-white text-lg mb-8">Social Media</h4>
              <ul className="space-y-4 font-sans font-light text-white/60 text-sm md:text-base">
                {socials.map((social) => {
                  const url = socialLinks[social.key] || "#";
                  return (
                    <li key={social.key}>
                      <a href={url} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                        {social.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Wordmark (Mobile ONLY - in back of social media) */}
            <div className="order-4 flex md:hidden flex-col justify-start">
              <h2 className="font-display font-bold text-4xl tracking-tighter leading-[0.9] text-white">
                Tex <span className="text-gold">&</span><br/>Turnkey<br/><span className="text-gold italic font-medium">Interiors</span>
              </h2>
            </div>
          </div>

          {/* Right side: Massive Wordmark (Hidden on Mobile) */}
          <div className="hidden md:flex lg:col-span-5 justify-start lg:justify-end mt-12 lg:mt-0">
            <h2 className="font-display font-bold md:text-7xl lg:text-[5.5rem] tracking-tighter leading-[0.9] text-white lg:text-right">
              Tex <span className="text-gold">&</span><br/>Turnkey<br/><span className="text-gold italic font-medium">Interiors</span>
            </h2>
          </div>
        </div>

        {/* Base Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs font-sans font-light text-white/40 gap-4">
          <div>© {new Date().getFullYear()} Tex & Turnkey Interiors LLC. All rights reserved.</div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
