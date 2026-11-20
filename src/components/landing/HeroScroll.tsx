import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, type Variants } from "motion/react";
import { ArrowDown, Home, Building2 } from "lucide-react";

// Eagerly import all frame URLs from the high-quality turnkey_frames set and sort by filename so order is stable.
const frameModules = import.meta.glob("../../assets/turnkey_frames/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const FRAME_URLS: string[] = Object.keys(frameModules)
  .sort()
  .map((k) => frameModules[k]);

const FRAME_COUNT = FRAME_URLS.length;

function useStageOpacity(progress: ReturnType<typeof useScroll>["scrollYProgress"], a: number, b: number) {
  // Framer Motion useTransform requires strictly increasing values in the domain array.
  // We use a tiny 1% fade to create a valid domain while keeping the transition crisp.
  const fade = 0.01;
  return useTransform(
    progress,
    [Math.max(0, a - fade), a, b, Math.min(1, b + fade)],
    [0, 1, 1, 0],
  );
}

// Word-by-word reveal animation config
const wordRevealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const wordRevealChild: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

/** Splits text into animated word spans. Accepts an array of segments where
 *  each segment can be plain text or an object with `text` and `className`
 *  for styled words (e.g. gradient text). */
function WordReveal({
  segments,
  className,
  as: Tag = "h1",
}: {
  segments: (string | { text: string; className: string })[];
  className?: string;
  as?: "h1" | "h2" | "p" | "span" | "div";
}) {
  const words: { word: string; className?: string }[] = [];

  for (const seg of segments) {
    if (typeof seg === "string") {
      seg.split(/\s+/).filter(Boolean).forEach((w) => words.push({ word: w }));
    } else {
      seg.text.split(/\s+/).filter(Boolean).forEach((w) => words.push({ word: w, className: seg.className }));
    }
  }

  return (
    <motion.div
      variants={wordRevealContainer}
      initial="hidden"
      animate="visible"
      className={className}
      // @ts-expect-error, dynamic tag name forwarding
      as={undefined}
    >
      {Tag === "h1" || Tag === "h2" || Tag === "p" ? (
        <Tag className={className}>
          {words.map((w, i) => (
            <motion.span
              key={`${w.word}-${i}`}
              variants={wordRevealChild}
              className={`inline-block ${w.className ?? ""}`}
              style={{ marginRight: "0.3em" }}
            >
              {w.word}
            </motion.span>
          ))}
        </Tag>
      ) : (
        words.map((w, i) => (
          <motion.span
            key={`${w.word}-${i}`}
            variants={wordRevealChild}
            className={`inline-block ${w.className ?? ""}`}
            style={{ marginRight: "0.3em" }}
          >
            {w.word}
          </motion.span>
        ))
      )}
    </motion.div>
  );
}

export function HeroScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Batched preloader: Loads the first batch instantly, then sequentially loads the rest
  // so the network connection pool isn't saturated, allowing other assets (like Projects images) to load.
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const imgs: HTMLImageElement[] = new Array(FRAME_COUNT);
    imagesRef.current = imgs;

    const BATCH_SIZE = 10;
    let currentBatchIndex = 0;

    function loadBatch() {
      if (cancelled || currentBatchIndex >= FRAME_COUNT) return;
      
      const start = currentBatchIndex;
      const end = Math.min(start + BATCH_SIZE, FRAME_COUNT);
      let loadedInBatch = 0;
      const totalInBatch = end - start;

      for (let i = start; i < end; i++) {
        const img = new Image();
        img.src = FRAME_URLS[i];
        img.decoding = "async";
        
        img.onload = img.onerror = () => {
          if (cancelled) return;
          loaded++;
          loadedInBatch++;
          
          if (i === 0) {
            setReady(true);
            drawFrame(0);
          }
          
          // Re-draw if we finished all frames
          if (loaded === FRAME_COUNT) {
            drawFrame(currentFrameRef.current);
          }

          // When batch finishes, schedule next batch via requestIdleCallback if available, or setTimeout
          if (loadedInBatch === totalInBatch) {
            currentBatchIndex = end;
            if (window.requestIdleCallback) {
              window.requestIdleCallback(loadBatch);
            } else {
              setTimeout(loadBatch, 50);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Resize canvas for DPR
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      drawFrame(currentFrameRef.current);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover math
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  // Drive frame from scroll using the highly optimized Framer Motion native binding
  // This restores the perfect smoothness from before by syncing exactly with React's layout
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(v * (FRAME_COUNT - 1))));
    if (idx === currentFrameRef.current) return;
    currentFrameRef.current = idx;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => drawFrame(idx));
  });

  // Stage opacities driven directly from scrollYProgress
  // Calibrated to the 284-frame turnkey_frames visual narrative:
  const opHero = useTransform(scrollYProgress, [0, 0.05, 0.07], [1, 1, 0]);
  const opThreshold = useStageOpacity(scrollYProgress, 0.09, 0.13);
  const opWelcome = useStageOpacity(scrollYProgress, 0.16, 0.23);
  const opLiving = useStageOpacity(scrollYProgress, 0.26, 0.38);
  const opJoinery = useStageOpacity(scrollYProgress, 0.41, 0.52);
  const opBedroom = useStageOpacity(scrollYProgress, 0.55, 0.68);
  const opFinishing = useStageOpacity(scrollYProgress, 0.71, 0.85);
  const opClosing = useStageOpacity(scrollYProgress, 0.88, 1.0);

  // Derive CSS visibility from opacity so stages are truly hidden when inactive.
  const visHero = useTransform(opHero, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visThreshold = useTransform(opThreshold, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visWelcome = useTransform(opWelcome, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visLiving = useTransform(opLiving, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visJoinery = useTransform(opJoinery, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visBedroom = useTransform(opBedroom, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visFinishing = useTransform(opFinishing, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");
  const visClosing = useTransform(opClosing, (v) => (v > 0.01 ? "visible" : "hidden") as "visible" | "hidden");

  // Track when stages first become active to trigger word reveals
  const [welcomeRevealed, setWelcomeRevealed] = useState(false);
  const [livingRevealed, setLivingRevealed] = useState(false);
  const [joineryRevealed, setJoineryRevealed] = useState(false);
  const [bedroomRevealed, setBedroomRevealed] = useState(false);
  const [finishingRevealed, setFinishingRevealed] = useState(false);
  const [closingRevealed, setClosingRevealed] = useState(false);
  useMotionValueEvent(opWelcome, "change", (v) => { if (v > 0.05 && !welcomeRevealed) setWelcomeRevealed(true); });
  useMotionValueEvent(opLiving, "change", (v) => { if (v > 0.05 && !livingRevealed) setLivingRevealed(true); });
  useMotionValueEvent(opJoinery, "change", (v) => { if (v > 0.05 && !joineryRevealed) setJoineryRevealed(true); });
  useMotionValueEvent(opBedroom, "change", (v) => { if (v > 0.05 && !bedroomRevealed) setBedroomRevealed(true); });
  useMotionValueEvent(opFinishing, "change", (v) => { if (v > 0.05 && !finishingRevealed) setFinishingRevealed(true); });
  useMotionValueEvent(opClosing, "change", (v) => { if (v > 0.05 && !closingRevealed) setClosingRevealed(true); });

  const t1y = useTransform(scrollYProgress, [0, 0.06], [0, -60]);
  const tWelcomeY = useTransform(scrollYProgress, [0.14, 0.22], [40, 0]);
  const barH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} id="top" className="relative" style={{ height: "700vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        {/* Static first frame for SSR / pre-canvas paint */}
        <img
          src={FRAME_URLS[0]}
          alt="Luxury smart villa exterior"
          fetchPriority="high"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"
            }`}
        />

        {/* Canvas frame sequence */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/40 pointer-events-none" />




        {/* Stage texts */}
        <div className="absolute inset-0 flex items-end justify-start pointer-events-none px-6 md:px-12 lg:px-20 pb-24 md:pb-32 lg:pb-36 z-20">
          {/* Hero */}
          <motion.div style={{ opacity: opHero, y: t1y, visibility: visHero }} className="absolute text-left max-w-3xl left-6 md:left-12 lg:left-20 bottom-8 md:bottom-12 lg:bottom-14">

            <motion.h1
              variants={wordRevealContainer}
              initial="hidden"
              animate="visible"
              className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6"
            >
              {["The", "Future"].map((w, i) => (
                <motion.span
                  key={w}
                  variants={wordRevealChild}
                  className="inline-block"
                  style={{ marginRight: "0.3em" }}
                >
                  {w}
                </motion.span>
              ))}
              <br />
              {["of"].map((w) => (
                <motion.span
                  key={w}
                  variants={wordRevealChild}
                  className="inline-block"
                  style={{ marginRight: "0.3em" }}
                >
                  {w}
                </motion.span>
              ))}
              <motion.span
                variants={wordRevealChild}
                className="inline-block text-gold pb-[0.15em]"
              >
                Living
              </motion.span>
            </motion.h1>
            <motion.p
              variants={wordRevealContainer}
              initial="hidden"
              animate="visible"
              className="text-foreground font-bold text-base md:text-lg max-w-xl"
            >
              {"Scroll to step inside an intelligent space, where uncompromising design meets flawless execution.".split(/\s+/).map((w, i) => (
                <motion.span
                  key={`sub-${i}`}
                  variants={wordRevealChild}
                  className="inline-block"
                  style={{ marginRight: "0.3em" }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.p>
            <div className="mt-10 pointer-events-auto flex flex-wrap gap-3 justify-start">
              <a
                href="#features"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md gold-gradient text-background font-semibold shadow-[var(--shadow-glow-gold)] hover:scale-[1.02] transition-transform"
              >
                <Home className="w-4 h-4" /> Transform Your Home
              </a>
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-md glass hover:border-gold text-foreground transition-colors border"
                style={{ borderColor: "color-mix(in oklab, var(--gold) 40%, transparent)" }}
              >
                <Building2 className="w-4 h-4 text-electric" /> Partner With Us
              </a>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity: opHero, visibility: visHero }}
            className="absolute bottom-10 md:bottom-14 lg:bottom-16 left-1/2 -translate-x-1/2 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 text-xs text-muted-foreground"
            >
              <ArrowDown className="w-3.5 h-3.5" /> Scroll
            </motion.div>
          </motion.div>

          {/* Threshold — Glass crossing (frames 23–37) */}
          <motion.div style={{ opacity: opThreshold, visibility: visThreshold }} className="absolute left-6 md:left-12 lg:left-20 bottom-24 md:bottom-32 lg:bottom-36 text-left">

          </motion.div>

          {/* Welcome — Inside living room (frames 40–62) */}
          <motion.div
            style={{ opacity: opWelcome, y: tWelcomeY, visibility: visWelcome }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={welcomeRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-4xl md:text-6xl lg:text-7xl"
            >
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>
                Premium
              </motion.span>
              <motion.span variants={wordRevealChild} className="inline-block text-gold">
                Interiors
              </motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={welcomeRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="mt-4 text-foreground font-semibold text-base md:text-lg italic"
            >
              Delivering uncompromising turnkey execution for the world's most discerning private and commercial spaces.
            </motion.p>
          </motion.div>

          {/* Bespoke Living — Art, sculptures & kitchen (frames 71–108) */}
          <motion.div
            style={{ opacity: opLiving, visibility: visLiving }}
            className="absolute inset-0 flex flex-col items-start justify-end px-6 md:px-12 lg:px-20 pb-24 md:pb-32 lg:pb-36"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={livingRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-3xl md:text-5xl lg:text-6xl max-w-2xl leading-[0.95] mb-4"
            >
              {["Curated", "Art,"].map((w) => (
                <motion.span key={w} variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>{w}</motion.span>
              ))}
              <br />
              <motion.span variants={wordRevealChild} className="inline-block text-gold" style={{ marginRight: "0.3em" }}>Custom</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block">Furniture</motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={livingRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm md:text-base font-semibold max-w-lg"
            >
              Every sculpture, sofa & accent piece is handpicked or commissioned to reflect your personal narrative.
            </motion.p>
          </motion.div>

          {/* Architectural Joinery — Corridors & staircase (frames 114–148) */}
          <motion.div
            style={{ opacity: opJoinery, visibility: visJoinery }}
            className="absolute inset-0 flex flex-col items-end justify-center text-right px-6 md:px-12 lg:px-20"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={joineryRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-3xl md:text-5xl lg:text-6xl max-w-xl leading-[0.95] mb-4"
            >
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Sculpted</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block text-gold" style={{ marginRight: "0.3em" }}>Staircases</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block">&</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Precision</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block">Millwork</motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={joineryRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm md:text-base font-semibold max-w-md"
            >
              From sweeping spiral staircases to wall-to-wall bespoke cabinetry — crafted with absolute precision by our master artisans.
            </motion.p>
          </motion.div>

          {/* Private Retreats — Master bedroom & wardrobe (frames 154–193) */}
          <motion.div
            style={{ opacity: opBedroom, visibility: visBedroom }}
            className="absolute inset-0 flex flex-col items-start justify-center px-6 md:px-12 lg:px-20"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={bedroomRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-3xl md:text-5xl lg:text-6xl max-w-2xl leading-[0.95] mb-4"
            >
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Master</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block text-gold">Suites</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Designed</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>for</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block">Serenity</motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={bedroomRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm md:text-base font-semibold max-w-lg"
            >
              Walk-in wardrobes, ambient lighting systems, and bespoke bed platforms — each bedroom a personal sanctuary.
            </motion.p>
          </motion.div>

          {/* Refined Finishing — Bathroom marble (frames 199–241) */}
          <motion.div
            style={{ opacity: opFinishing, visibility: visFinishing }}
            className="absolute inset-0 flex flex-col items-end justify-end text-right px-6 md:px-12 lg:px-20 pb-24 md:pb-32 lg:pb-36"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={finishingRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-3xl md:text-5xl lg:text-6xl max-w-xl leading-[0.95] mb-4"
            >
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Italian</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block text-gold">Marble</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block">&</motion.span>
              {" "}
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Natural</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block">Stone</motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={finishingRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm md:text-base font-semibold max-w-md"
            >
              Calacatta, Statuario, and onyx — sourced globally, finished locally with spa-grade precision.
            </motion.p>
          </motion.div>

          {/* Closing CTA — Final spa bathroom (frames 247–284) */}
          <motion.div
            style={{ opacity: opClosing, visibility: visClosing }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >

            <motion.h2
              variants={wordRevealContainer}
              initial="hidden"
              animate={closingRevealed ? "visible" : "hidden"}
              className="font-display font-bold text-4xl md:text-6xl lg:text-7xl max-w-3xl leading-[0.95] mb-4"
            >
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>One</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Team.</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>One</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block text-gold">Vision.</motion.span>
              <br />
              <motion.span variants={wordRevealChild} className="inline-block" style={{ marginRight: "0.3em" }}>Complete</motion.span>
              <motion.span variants={wordRevealChild} className="inline-block text-gold">Delivery.</motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={closingRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-foreground text-sm md:text-base font-semibold max-w-lg italic"
            >
              From concept to keys-in-hand — design, procurement, and execution orchestrating seamlessly as one.
            </motion.p>
          </motion.div>
        </div>

        {/* Scroll progress bar */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 h-[40vh] w-px bg-white/10">
          <motion.div
            style={{ height: barH }}
            className="w-full bg-gradient-to-b from-[var(--gold)] to-[var(--gold-soft)] shadow-[var(--shadow-glow-gold)]"
          />
        </div>
      </div>
    </section>
  );
}

