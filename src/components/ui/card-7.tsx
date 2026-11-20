import * as React from "react";
import { cn } from "@/lib/utils";
import { LinkButton } from "@/components/ui/button"; // Use the project's native LinkButton for routing
import { ArrowRight } from "lucide-react";

// Define the props for the TravelCard component (adapted for Services)
interface TravelCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  logo?: React.ReactNode;
  title: string;
  overview: string;
  href: string; // Dynamic path for navigation
  index?: number;
  total?: number;
}

const TravelCard = React.forwardRef<HTMLDivElement, TravelCardProps>(
  (
    {
      className,
      imageUrl,
      imageAlt,
      logo,
      title,
      overview,
      href,
      index,
      total,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative w-[103vw] md:w-[61vw] lg:w-[48vw] xl:w-[39vw] h-[70vh] md:h-[75vh] max-h-[920px] overflow-hidden rounded-[2rem] border border-white/10 bg-card shadow-lg",
          "transition-all duration-500 ease-in-out hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] flex-shrink-0",
          className
        )}
        {...props}
      >
        {/* Background Image with Zoom Effect on Hover */}
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
        />

        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent h-40 opacity-70" />

        {/* Content Container */}
        <div className="relative flex h-full flex-col justify-between p-6 md:p-8 lg:p-10 text-card-foreground">
          {/* Top Section: Logo */}
          <div className="flex h-40 items-start justify-between">
            {typeof index === 'number' && typeof total === 'number' ? (
              <span className="uppercase text-[10px] text-gold font-bold tracking-[0.2em] bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg h-fit">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            ) : (
              <div />
            )}
            {logo && (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/60 backdrop-blur-md transition-colors shadow-lg group-hover:border-gold/40 text-gold">
                {logo}
              </div>
            )}
          </div>

          {/* Middle Section: Details (slides up on hover) */}
          <div className="space-y-4 transition-transform duration-500 ease-in-out group-hover:-translate-y-16">
            <div>
              <h3 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight group-hover:text-gold transition-colors duration-300">{title}</h3>
            </div>
            <div>
              <p className="text-base md:text-lg text-white/80 leading-relaxed font-medium">
                {overview}
              </p>
            </div>
          </div>

          {/* Bottom Section: Button (revealed on hover) */}
          <div className="absolute -bottom-20 left-0 w-full p-6 md:p-8 lg:p-10 opacity-0 transition-all duration-500 ease-in-out group-hover:bottom-0 group-hover:opacity-100">
            <div className="flex items-center justify-start">
              <LinkButton to={href as any} variant="outline" className="text-white border-white/30 hover:bg-gold hover:border-gold hover:text-background h-12 px-8">
                Explore Capabilities <ArrowRight className="ml-2 h-4 w-4" />
              </LinkButton>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
TravelCard.displayName = "TravelCard";

export { TravelCard };
