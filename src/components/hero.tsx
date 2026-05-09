"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Phone, ArrowRight, Star } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const springConfig = { damping: 30, stiffness: 100 };
  const heroScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 0.85]), springConfig);
  const heroOpacity = useSpring(useTransform(scrollYProgress, [0, 0.6], [1, 0]), springConfig);
  const heroTranslateY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 200]), springConfig);

  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="relative min-h-[110vh] flex items-center justify-center pt-32 pb-40 overflow-hidden bg-background"
    >
      {/* Cinematic Background Layer */}
      <motion.div 
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="absolute inset-0 z-0"
      >
        <Image 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury HVAC Masterpiece"
          fill
          priority
          className="object-cover opacity-30 brightness-[0.7] grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05)_0%,transparent_70%)]" />
      </motion.div>

      <motion.div 
        style={{ y: heroTranslateY, opacity: heroOpacity, scale: heroScale }}
        className="container-tight relative z-10 w-full"
      >
        <div className="flex flex-col items-center text-center">
          {/* Elite Trust Badge - Architectural Detail */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="group inline-flex items-center gap-4 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl mb-12 cursor-default hover:border-primary/50 transition-colors duration-700"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-5 h-5 rounded-full border-2 border-background bg-zinc-800 shadow-xl" />
                ))}
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/80">
                Trusted by <span className="text-white">2.5k+</span> Elite Estates
              </span>
            </div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2">
              <Star size={10} className="fill-primary text-primary" />
              <span className="text-[10px] font-black text-white">4.9 / 5.0</span>
            </div>
          </motion.div>

          {/* Main Title - Massive High-Contrast Impact */}
          <div className="relative mb-12 w-full">
            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-9xl lg:text-[clamp(6rem,12vw,11rem)] font-black leading-[0.8] tracking-tighter will-change-transform"
            >
              ELITE <br />
              <span className="text-reveal">CLIMATE.</span>
            </motion.h1>
            
            {/* Decorative Outline Text for Depth */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.03 }}
              transition={{ delay: 1, duration: 2 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 w-full text-white pointer-events-none select-none font-black text-[clamp(8rem,15vw,13rem)] leading-none opacity-[0.02] hidden md:block"
              style={{ WebkitTextStroke: "1px white", color: "transparent" }}
            >
              HVAC
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl px-4"
          >
            <p className="text-base md:text-2xl text-muted mb-12 md:mb-16 font-medium leading-relaxed max-w-2xl mx-auto">
              We don't just install systems; we engineer atmospheres. Experience the pinnacle of HVAC technology designed for the world's most discerning homeowners.
            </p>
          </motion.div>

          {/* Luxury CTAs - Handcrafted Balance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 w-full sm:w-auto px-6"
          >
            <button className="btn-elite btn-elite-primary w-full sm:w-auto px-10 md:px-14 py-6 md:py-8 text-xs md:text-sm tracking-[0.4em] shadow-[0_30px_60px_rgba(0,242,255,0.2)] hover:shadow-[0_40px_80px_rgba(0,242,255,0.4)] transition-all group">
              Initialize Blueprint
              <ArrowRight size={18} className="ml-4 group-hover:translate-x-2 transition-transform md:w-[24px] md:h-[24px]" />
            </button>
            
            <a 
              href="tel:+1234567890"
              className="flex items-center justify-center gap-4 md:gap-6 w-full sm:w-auto px-8 py-4 text-white font-black text-xs md:text-sm tracking-[0.3em] uppercase hover:text-primary transition-all group"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:scale-110 transition-all duration-500">
                <Phone size={18} className="group-hover:rotate-12 transition-transform md:w-[22px] md:h-[22px]" />
              </div>
              Emergency Line
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Modern Scroll Indicator - Agency Style */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
      >
        <span className="text-[9px] font-black uppercase tracking-[0.5em] text-white/20 whitespace-nowrap">Explore The Standard</span>
        <div className="w-px h-16 md:h-24 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
