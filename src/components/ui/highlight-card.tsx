"use client";

import { FC, ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface ComponentProps {
  title: string;
  titleSize?: string;
  subtitle?: ReactNode;
  description: string[];
  icon?: ReactNode;
  footer?: ReactNode;
}

const Component: FC<ComponentProps> = ({ title, titleSize = "text-3xl md:text-5xl", subtitle, description, icon, footer }) => {
  return (
    <div className="group cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:-rotate-1 h-full w-full">
      <Card className="glass text-white rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden hover:border-gold/30 hover:shadow-[var(--shadow-glow-gold)] hover:shadow-3xl w-full h-full">
        
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/10 opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
          <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-gradient-to-tr from-gold/10 to-transparent blur-3xl opacity-30 group-hover:opacity-50 transform group-hover:scale-110 transition-all duration-700 animate-bounce"></div>
          <div className="absolute top-10 left-10 w-16 h-16 rounded-full bg-gold/5 blur-xl animate-ping"></div>
          <div className="absolute bottom-16 right-16 w-12 h-12 rounded-full bg-white/5 blur-lg animate-ping"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
        </div>

        <div className="p-8 md:p-12 relative z-10 flex flex-col items-start h-full">
          {subtitle && (
            <div className="mb-3">
              {subtitle}
            </div>
          )}
          
          <h3 className={`mb-6 font-display font-bold leading-tight text-white transform group-hover:scale-[1.02] transition-transform duration-300 text-left origin-left ${titleSize}`}>
            {title}
          </h3>

          <div className="space-y-4 mb-6 flex-grow">
            {description.map((line, idx) => (
              <p
                key={idx}
                className="text-foreground/90 text-sm md:text-base leading-relaxed transform group-hover:text-white transition-colors duration-300 text-left font-sans"
              >
                {line}
              </p>
            ))}
          </div>
          
          {footer && (
            <div className="mt-8 pt-6 border-t border-white/5 w-full">
              {footer}
            </div>
          )}

          <div className="absolute top-8 right-8 relative self-end -mt-10">
             <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping pointer-events-none"></div>
             <div className="absolute inset-0 rounded-full border border-white/10 animate-pulse pointer-events-none"></div>

             <div className="p-4 rounded-full bg-white/5 backdrop-blur-lg border border-white/20 shadow-2xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 hover:border-gold/30 hover:shadow-gold/20">
               <div className="transform group-hover:rotate-180 transition-transform duration-700 text-gold group-hover:text-white">
                 {icon}
               </div>
             </div>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-gold/10 to-transparent rounded-br-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </Card>
    </div>
  );
};

export default Component;
