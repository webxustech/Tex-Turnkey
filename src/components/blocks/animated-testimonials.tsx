"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Quote, Star } from "lucide-react"
import { motion, useAnimation, useInView, type Variants } from "motion/react"
import { useEffect, useRef, useState } from "react"

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar: string
}

export interface AnimatedTestimonialsProps {
  title?: string
  subtitle?: string
  badgeText?: string
  testimonials?: Testimonial[]
  autoRotateInterval?: number
  trustedCompanies?: string[]
  trustedCompaniesTitle?: string
  className?: string
}

export function AnimatedTestimonials({
  title = "Loved by the community",
  subtitle = "Don't just take our word for it. See what developers and companies have to say about our starter template.",
  badgeText = "Trusted by developers",
  testimonials = [],
  autoRotateInterval = 6000,
  trustedCompanies = [],
  trustedCompaniesTitle = "Trusted by developers from companies worldwide",
  className,
}: AnimatedTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  // Refs for scroll animations
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const controls = useAnimation()

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  // Trigger animations when section comes into view
  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [isInView, controls])

  // Auto rotate testimonials
  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, autoRotateInterval)

    return () => clearInterval(interval)
  }, [autoRotateInterval, testimonials.length])

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section ref={sectionRef} id="testimonials" className={`py-24 px-6 overflow-hidden bg-background ${className || ""}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid grid-cols-1 gap-16 w-full md:grid-cols-2 lg:gap-24"
        >
          {/* Left side: Heading and navigation */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center">
            <div className="space-y-6">
              {badgeText && (
                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gold/10 text-gold shadow-[var(--shadow-glow-gold)]">
                  <Star className="mr-1 h-3.5 w-3.5 fill-gold" />
                  <span>{badgeText}</span>
                </div>
              )}

              <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                {title.split(' ').map((word, i, arr) => 
                  i === arr.length - 1 ? <span key={i} className="text-gold ml-2">{word}</span> : <span key={i}>{word} </span>
                )}
              </h2>

              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed font-sans">{subtitle}</p>

              <div className="flex items-center gap-3 pt-4">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index ? "w-10 bg-gold" : "w-2.5 bg-muted-foreground/30"
                    }`}
                    aria-label={`View testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side: Testimonial cards */}
          <motion.div
            variants={itemVariants}
            className="relative grid grid-cols-1 items-stretch"
          >
            {testimonials.map((testimonial, index) => {
              const isActive = activeIndex === index
              return (
                <motion.div
                  key={testimonial.id}
                  className={`col-start-1 row-start-1 w-full h-full ${
                    isActive ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                  aria-hidden={!isActive}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : 40,
                    scale: isActive ? 1 : 0.96,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  style={{ zIndex: isActive ? 10 : 0 }}
                >
                  <div className="glass border border-white/10 shadow-2xl rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className="mb-5 flex gap-2">
                        {Array(testimonial.rating)
                          .fill(0)
                          .map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                          ))}
                      </div>

                      <div className="relative mb-6">
                        <Quote className="absolute -top-3 -left-3 h-10 w-10 sm:h-12 sm:w-12 text-white/5 rotate-180 pointer-events-none" />
                        <p className="relative z-10 text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-foreground/90 font-sans tracking-tight">
                          "{testimonial.content}"
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto pt-2">
                      <Separator className="mb-5 bg-white/10" />

                      <div className="flex items-center gap-4 min-w-0">
                        <Avatar className="h-12 w-12 shrink-0 border border-white/10 ring-2 ring-gold/20">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                          <AvatarFallback className="bg-background text-gold font-display font-bold">
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-white font-display leading-snug break-words">
                            {testimonial.name}
                          </h3>
                          <p className="text-sm text-muted-foreground font-sans leading-snug break-words mt-0.5">
                            {testimonial.role}, {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}

            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-gold/10 blur-[40px] z-[-1] pointer-events-none"></div>
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-electric/10 blur-[40px] z-[-1] pointer-events-none"></div>
          </motion.div>
        </motion.div>

        {/* Logo cloud */}
        {trustedCompanies.length > 0 && (
          <motion.div variants={itemVariants} initial="hidden" animate={controls} className="mt-28 pt-10 border-t border-white/5 text-center">
            <h3 className="text-sm font-medium tracking-[0.2em] uppercase text-white/30 mb-8">{trustedCompaniesTitle}</h3>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
              {trustedCompanies.map((company) => (
                <div key={company} className="text-2xl font-display font-semibold text-white/20 hover:text-white/40 transition-colors">
                  {company}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
