"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, ArrowRight } from "lucide-react";

export function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} className="section-padding bg-background relative overflow-hidden border-t border-white/5">
      <div className="container-tight relative z-10 px-6">
        
        {/* Elite Masterpiece Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-primary rounded-[3rem] md:rounded-[6rem] overflow-hidden p-10 sm:p-24 md:p-40 text-center shadow-[0_40px_100px_rgba(0,242,255,0.15)]"
        >
          {/* Animated Architectural Background */}
          <motion.div 
            style={{ y }}
            className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none"
          >
            <div className="absolute inset-0 bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:20px_20px] md:[background-size:40px_40px]" />
          </motion.div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Minimalist Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-black/5 backdrop-blur-xl px-6 md:px-12 py-2 md:py-4 rounded-full text-black font-black uppercase tracking-[0.4em] text-[8px] md:text-[10px] mb-10 md:mb-20 border border-black/5"
            >
              The Pinnacle Audit
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-6xl md:text-[9rem] font-black mb-8 md:mb-24 tracking-tighter text-black leading-[0.9] md:leading-none uppercase"
            >
              READY FOR THE <br className="hidden md:block" />
              GOLD STANDARD?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[13px] md:text-3xl text-black/70 font-medium mb-12 md:mb-32 max-w-4xl mx-auto leading-relaxed px-2 md:px-0"
            >
              Join the ranks of the world's most sophisticated estates. Our elite response team is standing by to engineer your environment.
            </motion.p>

            {/* High-Fidelity Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-12 w-full sm:w-auto">
              <button className="bg-black text-white w-full sm:w-auto px-10 md:px-20 py-5 md:py-10 rounded-2xl md:rounded-[2.5rem] font-black text-xs md:text-3xl tracking-[0.2em] md:tracking-normal uppercase md:normal-case hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-4 group">
                Initialize Blueprint 
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform md:w-[40px] md:h-[40px]" />
              </button>
              
              <a 
                href="tel:+1234567890" 
                className="flex items-center justify-center gap-4 w-full sm:w-auto px-6 md:px-16 py-4 md:py-10 text-black font-black text-xs md:text-3xl uppercase md:normal-case group"
              >
                <div className="w-10 h-10 md:w-24 md:h-24 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-all border border-black/5">
                  <Phone size={18} className="md:w-[36px] md:h-[36px]" />
                </div>
                24/7 Dispatch
              </a>
            </div>
          </div>
          
          {/* Elite Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-white/20 to-transparent opacity-30 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
