import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { Button, LinkButton } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";

// Use query: '?url' to ensure Vite returns asset URLs and avoids inlining large webp sequences into the JS bundle
const frameModules = import.meta.glob('../../assets/section_intro_frames/*.webp', { eager: true, query: '?url', import: 'default' });
const frameUrls = Object.entries(frameModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([_, url]) => url as string);

export function ShftHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Lazy, batched preloader: only starts fetching frames when section approaches the viewport
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [firstFrameLoaded, setFirstFrameLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = imagesRef.current[index];
    if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;

    if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
    }
    ctx.drawImage(img, 0, 0);
  };

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;
    const totalFrames = frameUrls.length;

    if (totalFrames === 0) {
      setFirstFrameLoaded(true);
      return;
    }

    const imgs: HTMLImageElement[] = new Array(totalFrames);
    imagesRef.current = imgs;

    const BATCH_SIZE = 8;
    let currentBatchIndex = 0;

    function loadBatch() {
      if (cancelled || currentBatchIndex >= totalFrames) return;

      const start = currentBatchIndex;
      const end = Math.min(start + BATCH_SIZE, totalFrames);
      let loadedInBatch = 0;
      const totalInBatch = end - start;

      for (let i = start; i < end; i++) {
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrls[i];

        img.onload = img.onerror = () => {
          if (cancelled) return;
          loadedInBatch++;

          if (i === 0) {
            setFirstFrameLoaded(true);
            drawFrame(0);
          } else if (i === currentFrameRef.current) {
            drawFrame(i);
          }

          if (loadedInBatch === totalInBatch) {
            currentBatchIndex = end;
            if (window.requestIdleCallback) {
              window.requestIdleCallback(loadBatch);
            } else {
              setTimeout(loadBatch, 40);
            }
          }
        };

        imgs[i] = img;
      }
    }

    loadBatch();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldLoad]);

  // Draw current frame once first frame is ready and on resize
  useEffect(() => {
    if (!firstFrameLoaded) return;
    const updateCanvas = () => drawFrame(currentFrameRef.current);
    updateCanvas();
    window.addEventListener("resize", updateCanvas);
    return () => window.removeEventListener("resize", updateCanvas);
  }, [firstFrameLoaded]);

  // Scrub through frames on scroll using fast canvas paints instead of DOM mutations
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current || !firstFrameLoaded || imagesRef.current.length === 0) return;

    const index = Math.min(
      imagesRef.current.length - 1,
      Math.max(0, Math.floor(latest * imagesRef.current.length))
    );

    if (index === currentFrameRef.current) return;
    currentFrameRef.current = index;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => drawFrame(index));
  });

  // Fade out and move text up slightly as the user scrolls
  // Block 1: 0 to 0.45 (Fades in, stays, fades out)
  const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.45], [0, 1, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0, 0.1], ["10%", "0%"]);

  // Block 2: 0.55 to 1.0 (Fades in later)
  const text2Opacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);
  const text2Y = useTransform(scrollYProgress, [0.55, 0.65], ["10%", "0%"]);

  const linesOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-[250vh] md:h-[400vh] bg-background">
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
        {/* Canvas for High-Performance Sequence Scrubbing */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

        {/* Typography 1 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-start justify-end pointer-events-none px-6 sm:px-12 md:px-20 lg:px-24 pb-28 sm:pb-36 z-10"
          style={{ opacity: text1Opacity, y: text1Y }}
        >
          <div className="w-full max-w-[1500px] mx-auto flex flex-col items-start">
            <div className="inline-flex flex-col items-start w-max max-w-full">
              <motion.h1 
                className="text-white font-display font-bold tracking-tight text-[clamp(3rem,11vw,8rem)] md:text-[clamp(4rem,9.5vw,9rem)] leading-[0.95]"
              >
                We Engineer
              </motion.h1>
              <div className="flex flex-row items-baseline gap-4 sm:gap-6 lg:gap-8 mt-2 sm:mt-4">
                <motion.h1 
                  className="text-gold font-display font-bold tracking-tight text-[clamp(3rem,11vw,8rem)] md:text-[clamp(4rem,9.5vw,9rem)] leading-[0.95] select-none pb-[0.2em] pr-[0.1em] -mb-[0.2em] -mr-[0.1em]"
                >
                  Luxury
                </motion.h1>
                <motion.p 
                  className="text-white/80 font-display font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-tight whitespace-nowrap"
                >
                  Turnkey Precision.
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Typography 2 */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 sm:px-12 md:px-20 lg:px-24 z-10"
          style={{ opacity: text2Opacity, y: text2Y }}
        >
          <div className="w-full max-w-[1500px] mx-auto flex flex-col items-center text-center">
            <div className="inline-flex flex-col w-max max-w-full items-center">
              <motion.h1 
                className="text-white font-display font-bold tracking-tight text-[clamp(3rem,11vw,8rem)] md:text-[clamp(4rem,9.5vw,9rem)] leading-[0.95]"
              >
                Flawless
              </motion.h1>
              <div className="flex flex-row items-baseline justify-center gap-4 sm:gap-6 lg:gap-8 mt-2 sm:mt-4">
                <motion.h1 
                  className="text-gold font-display font-bold tracking-tight text-[clamp(2.5rem,10vw,7.5rem)] md:text-[clamp(3.5rem,8vw,8rem)] leading-[0.95] select-none pb-[0.2em] pr-[0.1em] -mb-[0.2em] -mr-[0.1em]"
                >
                  Execution
                </motion.h1>
                <motion.p 
                  className="text-white/80 font-display font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-tight whitespace-nowrap"
                >
                  Uncompromising Quality.
                </motion.p>
              </div>

              {/* Added Primary CTA */}
              <motion.div className="mt-12 md:mt-16 pointer-events-auto">
                <Magnetic intensity={0.15}>
                  <LinkButton 
                    to="/contact" 
                    variant="default"
                    size="lg"
                  >
                    Start Your Project
                  </LinkButton>
                </Magnetic>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Overlay Elements (Lines & CTAs) */}
        <motion.div 
          className="absolute bottom-0 left-0 w-full h-16 sm:h-20 pointer-events-none z-20"
          style={{ opacity: linesOpacity }}
        >
          {/* Horizontal Line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/30" />
          
          <div className="relative w-full h-full px-6 sm:px-12 md:px-20 lg:px-24 max-w-[1500px] mx-auto flex">
            {/* Vertical Line */}
            <div className="absolute top-0 left-40 sm:left-48 md:left-64 w-[1px] h-full bg-white/30" />
            
            {/* Request a Proposal Text */}
            <div className="w-52 md:w-64 h-full flex items-center pointer-events-auto">
              <Button asChild variant="outline" className="border-white/10 hover:border-gold/50 bg-white/5 backdrop-blur-md">
                <a href="#contact" className="group">
                  <span>Request a Proposal</span>
                  <span className="w-0 overflow-hidden group-hover:w-4 transition-all duration-300 inline-block whitespace-nowrap ml-2">→</span>
                </a>
              </Button>
            </div>

            {/* Scroll Down Text */}
            <div className="flex-1 h-full flex items-center justify-end">
              <span className="text-white/60 text-[10px] sm:text-xs md:text-sm tracking-[0.2em] font-sans uppercase">
                [Scroll Down]
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

