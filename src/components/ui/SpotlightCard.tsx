import React, { useRef } from "react";
import "./SpotlightCard.css";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.25)",
}) => {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty("--mouse-x", `${x}px`);
    divRef.current.style.setProperty("--mouse-y", `${y}px`);
    divRef.current.style.setProperty("--spotlight-color", spotlightColor);
  };

  // Split className to apply flex layout and padding classes on the inner container
  // and visual properties (borders, rounded corners, backgrounds, scaling, transitions) to the outer card-spotlight container
  const classesArray = className.trim().split(/\s+/);
  
  const innerClassesArray = classesArray.filter(
    (c) =>
      c.startsWith("flex") ||
      c.startsWith("justify-") ||
      c.startsWith("items-") ||
      c.startsWith("gap-") ||
      // Match padding: e.g. p-6, px-4, py-8, pl-2, md:p-8, lg:px-10
      /^(?:[a-z0-9-]+:)?p[xytrbl]?-/.test(c)
  );
  
  const innerClasses = innerClassesArray.join(" ");

  const outerClasses = classesArray
    .filter((c) => !innerClassesArray.includes(c))
    .join(" ");

  // Check if parent card has standard height or min-height constraints
  const hasHeightConstraint = classesArray.some(
    (c) =>
      c.startsWith("h-") ||
      c.startsWith("min-h-") ||
      c.includes(":h-") ||
      c.includes(":min-h-")
  );

  const heightClass = hasHeightConstraint ? "h-full" : "h-auto";

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`card-spotlight ${outerClasses}`}
    >
      {/* Container wrapper for relative children, scaling dynamically between h-full or h-auto depending on parent card constraints to avoid layout collapse */}
      <div className={`relative z-10 w-full ${heightClass} ${innerClasses}`}>
        {children}
      </div>
    </div>
  );
};


