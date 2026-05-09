"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "The Glass House",
    location: "Beverly Hills",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    category: "Full Climate Integration",
  },
  {
    title: "Azure Marina",
    location: "Dubai Harbor",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    category: "Precision Marine HVAC",
  },
  {
    title: "Zenith Tower",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    category: "Industrial Air Flow",
  },
  {
    title: "Nordic Retreat",
    location: "Oslo",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
    category: "Thermal Excellence",
  },
];

export function WorkShowcase() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Desktop Scroll Transform - Precisely calibrated for 4 projects + View All
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  const springX = useSpring(x, { damping: 40, stiffness: 100 });

  return (
    <section id="projects" className="bg-background">
      {/* Mobile View: Vertical Stack */}
      <div className="lg:hidden section-padding">
        <div className="container-tight mb-16 text-center">
          <div className="text-primary font-black uppercase tracking-[0.5em] text-[10px] mb-6 opacity-70">Selected Works</div>
          <h2 className="text-5xl font-black leading-[0.9] tracking-tighter text-reveal">
            ENGINEERING <br />
            LANDMARKS.
          </h2>
        </div>
        
        <div className="container-tight space-y-12 px-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative w-full aspect-[10/12] rounded-[3rem] overflow-hidden glass-card"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-center items-center">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-[9px] mb-2">{project.category}</span>
                <h3 className="text-4xl font-black text-white leading-none tracking-tighter mb-4">{project.title}.</h3>
                <div className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em] mb-10">{project.location}</div>
                <button className="flex items-center gap-3 text-white font-black uppercase tracking-[0.4em] text-[10px] bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 active:scale-95 transition-transform">
                  Project Brief
                  <ArrowUpRight size={16} className="text-primary" />
                </button>
              </div>
            </motion.div>
          ))}
          
          <div className="pt-10 flex justify-center">
            <button className="btn-elite btn-elite-primary w-full shadow-2xl">
              View Full Portfolio
            </button>
          </div>
        </div>
      </div>

      {/* Desktop View: Sticky Horizontal Scroll */}
      <div ref={targetRef} className="hidden lg:block h-[400vh] relative">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          {/* Section Header */}
          <div className="container-tight mb-20 md:mb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-primary font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-8 opacity-70">Selected Works</div>
              <h2 className="text-reveal">
                ENGINEERING <br />
                LANDMARKS.
              </h2>
            </motion.div>
          </div>

          {/* Horizontal Scroll Content */}
          <motion.div style={{ x: springX }} className="flex gap-20 px-[12vw]">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="relative shrink-0 w-[38vw] aspect-[16/10] group rounded-[4rem] md:rounded-[5rem] overflow-hidden glass-card"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="38vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                
                {/* Luxury Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700" />
                
                <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-end">
                  <div className="flex flex-col gap-4 mb-8 md:mb-12 translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] md:text-xs opacity-80">{project.category}</span>
                    <h3 className="text-3xl md:text-5xl font-black text-white leading-none tracking-tighter">{project.title}.</h3>
                    <div className="text-white/40 text-[10px] md:text-sm font-black uppercase tracking-[0.2em]">
                      <span>{project.location}</span>
                    </div>
                  </div>
                  
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                    <button className="flex items-center gap-4 text-white font-black uppercase tracking-[0.4em] text-[10px] md:text-xs group/btn">
                      <span className="border-b-2 border-primary/20 group-hover:border-primary pb-2 transition-all">View Case Study</span>
                      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-black transition-all">
                        <ArrowUpRight size={20} className="md:w-[24px] md:h-[24px]" />
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Desktop View All */}
            <div className="shrink-0 w-[38vw] aspect-[16/10] flex items-center justify-center">
              <button className="group flex flex-col items-center gap-10">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all duration-700 relative overflow-hidden">
                   <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                   <ArrowUpRight size={60} className="text-white group-hover:text-primary transition-colors group-hover:scale-125 md:w-[80px] md:h-[80px]" />
                </div>
                <span className="text-2xl md:text-3xl font-black text-white uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all">Full Portfolio</span>
              </button>
            </div>
          </motion.div>

          {/* Progress Bar - Desktop Only */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              style={{ scaleX: scrollYProgress }}
              className="h-full bg-primary origin-left"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
