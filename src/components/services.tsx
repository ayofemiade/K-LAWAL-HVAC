"use client";

import { motion } from "framer-motion";
import { Snowflake, Flame, Building2, Wind, ArrowRight } from "lucide-react";
import Image from "next/image";

const services = [
  {
    title: "Precision Cooling",
    description: "Ultra-efficient climate architectures engineered for whisper-quiet performance in high-stakes environments.",
    icon: Snowflake,
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ec3?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Heating Excellence",
    description: "Bespoke thermal solutions designed to provide absolute comfort consistency regardless of exterior volatility.",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Industrial Systems",
    description: "Large-scale climate control engineering for commercial landmarks and complex industrial operations.",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=1600",
  },
  {
    title: "Air Purification",
    description: "Biological-grade filtration systems delivering the pinnacle of indoor air health and purity.",
    icon: Wind,
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1200",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-background section-padding border-t border-white/5 overflow-hidden">
      <div className="container-tight flex flex-col items-center">
        
        {/* Elite Centered Header */}
        <div className="text-center max-w-4xl mx-auto mb-32 md:mb-56">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-8 md:mb-12 opacity-80"
          >
            Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-reveal"
          >
            ELITE ENGINEERING.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-2xl text-muted font-medium leading-relaxed mt-10 md:mt-16 max-w-2xl mx-auto"
          >
            We design and deploy high-performance climate ecosystems for the world's most sophisticated properties.
          </motion.p>
        </div>

        {/* Luxury Full-Width Stacked Cards - PERFECTLY CENTERED */}
        <div className="w-full max-w-6xl space-y-24 md:space-y-48">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-[3rem] md:rounded-[6rem] overflow-hidden border border-white/5 bg-zinc-900/20 glass-card w-full"
            >
              {/* Immersive Background */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill
                  sizes="100vw"
                  className="object-cover opacity-5 group-hover:opacity-15 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                />
                <div className="absolute inset-0 bg-gradient-to-br from-background via-transparent to-transparent opacity-60" />
              </div>

              {/* Content Layer - PIXEL PERFECT CENTERING */}
              <div className="relative z-10 p-12 md:p-24 lg:p-40 flex flex-col items-center text-center">
                <div className="w-12 h-12 md:w-24 md:h-24 rounded-2xl md:rounded-[2.5rem] bg-primary/5 border border-primary/10 flex items-center justify-center mb-10 md:mb-20 group-hover:bg-primary group-hover:rotate-12 transition-all duration-700 shadow-2xl">
                  <service.icon size={20} className="text-primary group-hover:text-black transition-all duration-700 md:w-[40px] md:h-[40px]" />
                </div>
                
                <div className="w-full max-w-4xl">
                  <h3 className="text-2xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-white mb-6 md:mb-12 group-hover:text-primary transition-colors tracking-tighter leading-none uppercase">
                    {service.title}.
                  </h3>
                  
                  <p className="text-[12px] sm:text-sm md:text-xl lg:text-3xl text-muted font-medium leading-relaxed mb-12 md:mb-24 max-w-3xl mx-auto group-hover:text-white/90 transition-colors duration-700">
                    {service.description}
                  </p>
                  
                  <div className="inline-flex items-center justify-center gap-8 text-[9px] md:text-xs font-black uppercase tracking-[0.5em] text-white/40 group-hover:text-primary transition-all duration-700 group/btn cursor-pointer">
                    <div className="h-px w-12 md:w-20 bg-white/5 group-hover:bg-primary/20 transition-colors" />
                    <span className="border-b-2 border-transparent group-hover/btn:border-primary pb-2 transition-all">Project Brief</span>
                    <div className="h-px w-12 md:w-20 bg-white/5 group-hover:bg-primary/20 transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
