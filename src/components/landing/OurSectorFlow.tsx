import React from 'react';
import FlowArt, { FlowSection } from '../ui/story-scroll';
import { 
  Building2, 
  Hotel, 
  Home, 
  ShoppingBag, 
  Plane, 
  Map, 
  Sofa, 
  Briefcase,
  Utensils
} from 'lucide-react';

export function OurSectorFlow() {
  return (
    <FlowArt aria-label="Our Sector Flow">
      {/* Sector 1: Residential */}
      <FlowSection 
        id="residential"
        aria-label="Residential" 
        style={{ color: '#fff' }}
        bgImage="/images/sectors/residential.jpg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">01 — Our Residential Sector</p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.85] tracking-tight">
            Smart <br />
            <span className="text-gold">Villas &amp; Estates</span>
          </h2>
        </div>
        <hr className="my-4 md:my-5 border-none border-t border-white/10 opacity-100" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mt-4 md:mt-6">
          <p className="max-w-[50ch] text-[clamp(1rem,1.5vw,1.5rem)] font-sans leading-relaxed text-white/80">
            We craft ultra-luxury living spaces that seamlessly blend timeless craftsmanship with state-of-the-art intelligent home systems. Every material is meticulously sourced, and every layout is thoughtfully curated to transform ordinary houses into intimate, personalized sanctuaries that inspire daily living.
          </p>
          
          <div className="flex gap-[2vw] flex-wrap md:flex-nowrap w-full md:w-1/2">
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <Sofa className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Bespoke Furnishings</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Custom-designed millwork, rare stonework, and handpicked textiles tailored to your lifestyle.
              </p>
            </div>
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <Home className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Home Automation</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Invisible technology integration for ambient lighting, climate control, and advanced security.
              </p>
            </div>
          </div>
        </div>
      </FlowSection>

      {/* Sector 2: Commercial */}
      <FlowSection 
        id="commercial"
        aria-label="Commercial" 
        style={{ color: '#fff' }}
        bgImage="/images/sectors/commercial.jpg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">02 — Our Commercial Sector</p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.85] tracking-tight">
            Corporate <br />
            <span className="text-gold">Headquarters</span>
          </h2>
        </div>
        <hr className="my-4 md:my-5 border-none border-t border-white/10" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mt-4 md:mt-6">
          <p className="max-w-[50ch] text-[clamp(1rem,1.5vw,1.5rem)] font-sans leading-relaxed text-white/80">
            Inspiring productivity and prestige through meticulously planned, wellness-focused commercial environments. We design corporate spaces that not only elevate your global brand identity but also foster collaboration, employee well-being, and an uncompromising standard of professional excellence.
          </p>

          <div className="flex gap-[2vw] flex-wrap md:flex-nowrap w-full md:w-1/2">
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-4 border border-white/10">
                <Briefcase className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Executive Suites</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Sophisticated boardrooms and executive offices featuring premium acoustics and commanding aesthetics.
              </p>
            </div>
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-4 border border-white/10">
                <Building2 className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Collaborative Hubs</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Dynamic, ergonomic open workspaces designed to foster innovation and team synergy.
              </p>
            </div>
          </div>
        </div>
      </FlowSection>

      {/* Sector 3: Hospitality */}
      <FlowSection 
        id="hospitality"
        aria-label="Hospitality" 
        style={{ color: '#fff' }}
        bgImage="/images/sectors/hospitality.jpg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">03 — Our Hospitality Sector</p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.85] tracking-tight">
            Luxury <br />
            <span className="text-gold">Resorts &amp; Hotels</span>
          </h2>
        </div>
        <hr className="my-4 md:my-5 border-none border-t border-white/10" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mt-4 md:mt-6">
          <p className="max-w-[50ch] text-[clamp(1rem,1.5vw,1.5rem)] font-sans leading-relaxed text-white/80">
            We deliver uncompromising luxury for the world's most prestigious hospitality brands. By orchestrating exquisite spatial design, dramatic lighting, and flawless acoustic treatments, we create immersive and unforgettable experiences that captivate your most discerning guests.
          </p>

          <div className="flex gap-[2vw] flex-wrap md:flex-nowrap w-full md:w-1/2">
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <Hotel className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Grand Lobbies</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Awe-inspiring entrances crafted with bespoke joinery, monolithic stone, and dramatic lighting.
              </p>
            </div>
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <Utensils className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Fine Dining</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Atmospheric restaurant interiors that perfectly balance intimate lighting with flawless acoustic treatment.
              </p>
            </div>
          </div>
        </div>
      </FlowSection>

      {/* Sector 4: Transport */}
      <FlowSection 
        id="transport"
        aria-label="Transport" 
        style={{ color: '#fff' }}
        bgImage="/images/sectors/transport.jpg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">04 — Our Transport Sector</p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.85] tracking-tight">
            Premium <br />
            <span className="text-gold">Travel Lounges</span>
          </h2>
        </div>
        <hr className="my-4 md:my-5 border-none border-t border-white/10" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mt-4 md:mt-6">
          <p className="max-w-[50ch] text-[clamp(1rem,1.5vw,1.5rem)] font-sans leading-relaxed text-white/80">
            Redefining the journey with world-class aviation and transit hubs. We engineer highly durable yet exceptionally luxurious environments designed to withstand heavy passenger traffic while providing an oasis of serenity, comfort, and premium exclusivity for global travelers.
          </p>

          <div className="flex gap-[2vw] flex-wrap md:flex-nowrap w-full md:w-1/2">
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-4 border border-white/10">
                <Plane className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Aviation Lounges</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                First-class VIP terminal lounges featuring serene styling, privacy pods, and premium amenities.
              </p>
            </div>
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-4 border border-white/10">
                <Map className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Transit Hubs</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Durable, high-performance interior execution scaled for massive concourses and passenger flows.
              </p>
            </div>
          </div>
        </div>
      </FlowSection>

      {/* Sector 5: Mixed-Use */}
      <FlowSection 
        id="mixed-use"
        aria-label="Mixed-Use" 
        style={{ color: '#fff' }}
        bgImage="/images/sectors/mixed-use.jpg"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">05 — Our Mixed-Use Sector</p>
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.85] tracking-tight">
            Integrated <br />
            <span className="text-gold">Developments</span>
          </h2>
        </div>
        <hr className="my-4 md:my-5 border-none border-t border-white/10" />
        
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mt-4 md:mt-6">
          <p className="max-w-[50ch] text-[clamp(1rem,1.5vw,1.5rem)] font-sans leading-relaxed text-white/80">
            Harmonizing retail, residential, and commercial elements into cohesive, community-centric masterpieces. We architect dynamic developments that balance vibrant public spaces with private exclusivity, creating thriving urban ecosystems that redefine modern metropolitan living.
          </p>

          <div className="flex gap-[2vw] flex-wrap md:flex-nowrap w-full md:w-1/2">
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Retail Plazas</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Immersive shopping and entertainment zones crafted to maximize footfall and brand engagement.
              </p>
            </div>
            <div className="flex-1 min-w-[150px]">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 border border-gold/20">
                <Building2 className="w-5 h-5" />
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-white">Urban Harmony</p>
              <p className="text-xs md:text-sm leading-relaxed opacity-60 font-sans">
                Seamlessly blending high-end residential living with vibrant commercial and social amenities.
              </p>
            </div>
          </div>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
