"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InteractiveTravelCardProps {
  title: React.ReactNode;
  subtitle: React.ReactNode;
  description?: React.ReactNode;
  imageUrl: string;
  actionText?: string;
  href?: string;
  onActionClick?: () => void;
  className?: string;
}

export const InteractiveTravelCard = React.forwardRef<
  HTMLDivElement,
  InteractiveTravelCardProps
>(
  (
    { title, subtitle, description, imageUrl, actionText, href, onActionClick, className },
    ref
  ) => {
    // --- 3D Tilt Animation Logic ---
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ["10.5deg", "-10.5deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-10.5deg", "10.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const { width, height, left, top } = rect;
      const mouseXVal = e.clientX - left;
      const mouseYVal = e.clientY - top;
      const xPct = mouseXVal / width - 0.5;
      const yPct = mouseYVal / height - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <div style={{ perspective: "1000px" }} className={cn("w-full h-full", className)}>
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full rounded-3xl bg-transparent shadow-2xl border border-white/10"
        >
          <div
            style={{
              transform: "translateZ(50px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-0 h-full w-full rounded-3xl overflow-hidden"
          >
            {/* Background Image */}
            <img
              src={imageUrl}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            
            {/* Darkening overlay for better text contrast over the image */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Card Content (Header & Footer) */}
            <div className="absolute bottom-6 left-6 right-6 text-white flex flex-col justify-end">
              <div className="glass-strong rounded-2xl border border-white/15 p-5 md:p-6 backdrop-blur-lg shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 to-transparent opacity-50 pointer-events-none" />
                <div className="relative z-10 flex flex-col">
                  <motion.div 
                    style={{ transform: "translateZ(30px)" }}
                    className="mb-1"
                  >
                    {subtitle}
                  </motion.div>
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <motion.div 
                        style={{ transform: "translateZ(50px)" }}
                      >
                        {title}
                      </motion.div>
                      {description && (
                        <motion.div 
                          style={{ transform: "translateZ(40px)" }}
                          className="mt-2"
                        >
                          {description}
                        </motion.div>
                      )}
                    </div>
                    {href && (
                      <motion.a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, rotate: "2.5deg" }}
                        whileTap={{ scale: 0.9 }}
                        style={{ transform: "translateZ(60px)" }}
                        className="ml-4 flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 transition-colors hover:bg-white/20"
                      >
                        <ArrowUpRight className="h-5 w-5 text-white" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Footer Button */}
                {actionText && onActionClick && (
                  <motion.button
                    onClick={onActionClick}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ transform: "translateZ(40px)" }}
                    className="relative z-10 mt-6 w-full rounded-xl py-3 text-center font-semibold text-white transition-colors bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20"
                  >
                    {actionText}
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }
);
InteractiveTravelCard.displayName = "InteractiveTravelCard";
