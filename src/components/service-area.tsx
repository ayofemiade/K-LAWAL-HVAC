"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ArrowRight } from "lucide-react";

const locations = [
  "Metropolis Elite",
  "Northridge Estates",
  "Westside Luxury",
  "Southbay District",
  "The Waterfront",
  "Central Heights",
  "Ridgeview Park",
  "Metropolitan Core",
];

export function ServiceArea() {
  return (
    <section id="service-area" className="section-padding relative overflow-hidden bg-background border-t border-white/5">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary blur-[150px] rounded-full" />
      </div>

      <div className="container-tight relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-40">
          
          {/* Content & Locations */}
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-10 opacity-70"
            >
              The Reach
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-reveal mb-12"
            >
              LOCATIONS <br />
              COVERED.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-2xl text-muted font-medium leading-relaxed mb-20 max-w-xl mx-auto lg:mx-0"
            >
              Our elite fleet is strategically positioned to ensure rapid, sub-30-minute response times across the entire metropolitan area.
            </motion.p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
              {locations.map((loc, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.8 }}
                  className="flex items-center justify-center lg:justify-start gap-6 p-8 md:p-10 glass-card rounded-[2rem] border-white/5 hover:border-primary/40 transition-all duration-700 group cursor-default shadow-2xl"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:bg-primary group-hover:text-black transition-all duration-700">
                    <MapPin size={18} className="group-hover:scale-125 transition-transform md:w-[22px] md:h-[22px]" />
                  </div>
                  <span className="text-white font-black uppercase tracking-[0.3em] text-[10px] md:text-sm group-hover:text-primary transition-colors">{loc}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Interactive Fleet Map */}
          <div className="lg:w-1/2 w-full relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square rounded-[4rem] md:rounded-[6rem] overflow-hidden glass-premium p-6 md:p-16 shadow-[0_0_150px_rgba(0,242,255,0.1)]"
            >
              {/* Fleet Map Core */}
              <div className="w-full h-full bg-zinc-950 rounded-[3rem] md:rounded-[5rem] relative overflow-hidden bg-[radial-gradient(#1a1a1a_2px,transparent_2px)] [background-size:24px_24px] md:[background-size:40px_40px] border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-40" />
                
                {/* Master Hubs */}
                {[
                  { t: "15%", l: "25%" },
                  { t: "40%", l: "65%" },
                  { t: "75%", l: "35%" },
                  { t: "25%", l: "80%" },
                  { t: "65%", l: "15%" },
                ].map((pos, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 1, type: "spring" }}
                    className="absolute"
                    style={{ top: pos.t, left: pos.l }}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 animate-ping bg-primary/20 rounded-full scale-[3] md:scale-[5]" />
                      <div className="relative w-4 h-4 md:w-6 md:h-6 bg-primary rounded-full shadow-[0_0_40px_rgba(0,242,255,1)] flex items-center justify-center">
                        <div className="w-1 h-1 md:w-2 md:h-2 bg-white rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {/* Live Fleet Status Overlay */}
                <div className="absolute bottom-8 left-8 right-8 md:bottom-16 md:left-16 md:right-16 glass-premium p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] border-primary/20 shadow-2xl backdrop-blur-3xl">
                  <div className="flex items-center gap-6 md:gap-10 mb-8">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Navigation size={24} className="text-primary animate-pulse md:w-[32px] md:h-[32px]" />
                    </div>
                    <div>
                      <span className="font-black text-white uppercase tracking-[0.4em] text-[10px] md:text-xs mb-2 block opacity-80">Live Deployment Map</span>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-primary font-black text-[9px] uppercase tracking-widest">Active Monitoring</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-[10px] md:text-xs text-muted font-black uppercase tracking-widest mb-2 opacity-50">Personnel</div>
                      <div className="text-3xl md:text-5xl font-black text-white tracking-tighter">24 <span className="text-lg opacity-30">Elite</span></div>
                    </div>
                    <div>
                      <div className="text-[10px] md:text-xs text-muted font-black uppercase tracking-widest mb-2 opacity-50">Response</div>
                      <div className="text-3xl md:text-5xl font-black text-white tracking-tighter">18 <span className="text-lg opacity-30">Min</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
