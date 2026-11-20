import { useState, useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  Building2,
  Loader2,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  X
} from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";

export const Route = createFileRoute("/projects_/$projectSlug")({
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { projectSlug } = Route.useParams();

  const project = getProjectBySlug(projectSlug);
  const error = project ? "" : "Project not found.";
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectSlug]);

  if (error || !project) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 px-6">
          <h1 className="font-display font-bold text-4xl text-white mb-4">Project Not Found</h1>
          <p className="text-slate-400 mb-8 max-w-md text-center">{error}</p>
          <LinkButton to="/projects" variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" /> Return to Portfolio
          </LinkButton>
        </main>
        <Footer />
      </div>
    );
  }

  // Parse gallery images
  let gallery: string[] = [];
  try {
    if (project.gallery_images) {
      gallery = typeof project.gallery_images === 'string' ? JSON.parse(project.gallery_images) : project.gallery_images;
    }
  } catch(e) {
    console.error("Failed to parse gallery images", e);
  }

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImage) return;
    const currentIndex = gallery.indexOf(selectedImage);
    if (currentIndex < gallery.length - 1) {
      setSelectedImage(gallery[currentIndex + 1]);
    } else {
      setSelectedImage(gallery[0]);
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImage) return;
    const currentIndex = gallery.indexOf(selectedImage);
    if (currentIndex > 0) {
      setSelectedImage(gallery[currentIndex - 1]);
    } else {
      setSelectedImage(gallery[gallery.length - 1]);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-gold/30 selection:text-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[70vh] flex items-end pb-24 pt-48 px-6 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src={project.featured_image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              {/* Breadcrumb */}
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gold mb-6 font-mono">
                <Link to="/projects" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowLeft className="w-3 h-3" /> Back
                </Link>
                <span className="text-white/50">/</span>
                <span className="text-white/80">Portfolio</span>
                <span className="text-white/50">/</span>
                <span>{project.category}</span>
              </div>

              <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.1] mb-6">
                {project.title}
              </h1>

              {/* Quick Specs */}
              <div className="flex flex-wrap items-center gap-6 text-sm font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gold" />
                  <span className="capitalize">{project.category} Fit-Out</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>
                    {new Date(project.created_at).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric"
                    })}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTENT & DESCRIPTION */}
        <section className="py-24 px-6 border-b border-white/5 relative z-10 bg-background">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
            
            {/* Left: Project Overview */}
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
              >
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-4">
                  Project Overview
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/50 to-transparent"></div>
                </h2>
                
                {/* Rich Text Rendering Container */}
                <div 
                  className="prose prose-invert prose-lg whitespace-pre-wrap prose-p:text-slate-400 prose-headings:text-white prose-a:text-gold hover:prose-a:text-white prose-strong:text-white max-w-none font-sans leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
              </motion.div>
            </div>

            {/* Right: Info Sidebar */}
            <div className="lg:w-1/3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 sticky top-32 backdrop-blur-md shadow-2xl shadow-black/50"
              >
                <h3 className="text-xl font-display font-bold text-white mb-6">At a Glance</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Status</div>
                    <div className="text-slate-200 capitalize flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-[0_0_8px_rgba(255,215,0,0.6)]"></div>
                      {project.status === 'published' ? 'Completed' : project.status}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Category</div>
                    <div className="text-slate-200 capitalize">{project.category}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Location</div>
                    <div className="text-slate-200">{project.location || 'Not Specified'}</div>
                  </div>
                  {project.author_name && (
                    <div>
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Curated By</div>
                      <div className="text-slate-200">{project.author_name}</div>
                    </div>
                  )}
                </div>

                <div className="mt-16 pt-10 border-t border-white/10 relative">
                  {/* Subtle radial glow to detach button from the background */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gold blur-[60px] opacity-20 pointer-events-none" />
                  
                  <div className="relative z-10">
                    <LinkButton to="/contact" variant="default" size="lg" className="w-full shadow-[0_0_20px_rgba(200,169,126,0.3)]">
                      Discuss Your Project <ChevronRight className="w-4 h-4 ml-2" />
                    </LinkButton>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* GALLERY GRID */}
        {gallery.length > 0 && (
          <section className="py-32 px-6 bg-black relative z-10 border-b border-white/5">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="mb-16"
              >
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                  Visual Gallery
                </h2>
                <p className="text-slate-400 font-mono text-sm tracking-wide uppercase">
                  Explore the intricate details
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.map((img, idx) => {
                  // Stagger images slightly and mix landscape/portrait dynamically
                  const isLarge = idx % 5 === 0; // Every 5th image takes 2 columns if on large screen
                  
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                      className={`relative group rounded-3xl overflow-hidden bg-white/5 border border-white/10 aspect-square ${isLarge ? 'md:col-span-2 md:aspect-[2/1]' : ''}`}
                    >
                      <img 
                        src={img} 
                        alt={`${project.title} Gallery ${idx + 1}`} 
                        className="w-full h-full object-cover filter group-hover:brightness-110 group-hover:scale-105 transition-all duration-700"
                        loading="lazy"
                      />
                      <div 
                        onClick={() => setSelectedImage(img)}
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px] cursor-pointer z-10"
                      >
                        <div className="w-14 h-14 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                          <Maximize2 className="w-6 h-6" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

      </main>

      {/* FULLSCREEN IMAGE MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-12 cursor-zoom-out"
          >
            {/* Close Button */}
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 backdrop-blur-md hover:scale-110 shadow-lg shadow-black/50 border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            {gallery.length > 1 && (
              <button 
                onClick={handlePrevImage}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 backdrop-blur-md hover:scale-110 shadow-lg shadow-black/50 border border-white/10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
            )}

            {/* Next Button */}
            {gallery.length > 1 && (
              <button 
                onClick={handleNextImage}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-50 backdrop-blur-md hover:scale-110 shadow-lg shadow-black/50 border border-white/10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            )}

            {/* Image */}
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Expanded view"
              className="w-full h-full object-contain max-h-[90vh] rounded-xl shadow-2xl shadow-black/50 cursor-default relative z-40"
              onClick={(e) => e.stopPropagation()} // Prevent click from closing when clicking image itself
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
