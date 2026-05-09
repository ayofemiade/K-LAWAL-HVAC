"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-background">
      <div className="container-tight transform-gpu">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Content */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-6">Our Legacy</div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                ENGINEERING <span className="text-reveal">PERFECTION</span> SINCE 2008.
              </h2>
              <p className="text-xl text-muted font-medium leading-relaxed mb-8">
                K LAWAL HVAC was founded on a simple principle: every home and business deserves world-class climate control. What started as a small team of passionate engineers has evolved into the region's premier choice for luxury HVAC solutions.
              </p>
              <p className="text-lg text-muted font-medium leading-relaxed mb-10">
                We believe that heating and cooling systems are the lifeblood of any modern structure. That's why we approach every project with the precision of an architect and the reliability of a high-performance engine.
              </p>
              
              <div className="space-y-4 mb-12">
                {[
                  "NATE Certified Master Technicians",
                  "Energy-Efficient Engineering Focus",
                  "Unrivaled 24/7 Response Infrastructure",
                  "Bespoke Climate Control Solutions"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-primary" />
                    <span className="font-bold text-white text-sm uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center gap-8 border-t border-white/5 pt-10">
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">15+</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted">Years</span>
                </div>
                <div className="w-px h-10 bg-white/5" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">50+</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted">Experts</span>
                </div>
                <div className="w-px h-10 bg-white/5" />
                <div className="flex flex-col">
                  <span className="text-3xl font-black text-white">100%</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted">Licensed</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visuals */}
          <div className="lg:w-1/2 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4 pt-12">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 h-64 relative glass-card">
                  <Image 
                    src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800" 
                    alt="HVAC Installation" 
                    fill
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 h-80 relative glass-card">
                  <Image 
                    src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800" 
                    alt="Team meeting" 
                    fill
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 h-80 relative glass-card">
                  <Image 
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800" 
                    alt="Construction site" 
                    fill
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 h-64 relative glass-card">
                  <Image 
                    src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800" 
                    alt="HVAC unit" 
                    fill
                    className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
