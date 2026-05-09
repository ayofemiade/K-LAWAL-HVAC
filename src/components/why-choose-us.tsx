"use client";

import { motion } from "framer-motion";
import { Award, ArrowUpRight, Zap, Shield, Target } from "lucide-react";

const stats = [
  { label: "Engineering Experts", value: "50+", sub: "Certified Specialists", icon: Award },
  { label: "Successful Projects", value: "2.5k+", sub: "Luxury Installations", icon: Target },
  { label: "Client Satisfaction", value: "99%", sub: "Diamond Standard", icon: Shield },
  { label: "Response Time", value: "30m", sub: "Priority Dispatch", icon: Zap },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding bg-secondary relative overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-primary/5 blur-[150px] md:blur-[300px] rounded-full pointer-events-none" />

      <div className="container-tight relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
          
          {/* Stats Grid - High Density Luxury */}
          <div className="lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 order-2 lg:order-1 w-full">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] flex flex-col justify-between h-56 md:h-72 group"
              >
                <div className="flex justify-between items-start">
                  <div className="text-4xl md:text-7xl font-black text-white group-hover:text-primary transition-all duration-700 tracking-tighter leading-none">
                    {stat.value}
                  </div>
                  <stat.icon size={24} className="text-white/10 group-hover:text-primary transition-colors md:w-[28px] md:h-[28px]" />
                </div>
                <div>
                  <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white mb-2 group-hover:text-primary transition-colors">
                    {stat.label}
                  </div>
                  <div className="text-[8px] md:text-[9px] text-muted font-black uppercase tracking-[0.4em] opacity-40">
                    {stat.sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Context & Expertise */}
          <div className="lg:w-[45%] order-1 lg:order-2 w-full text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-primary font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-8 opacity-70">The Expertise</div>
              <h2 className="text-reveal mb-10 md:mb-12 text-4xl md:text-6xl lg:text-8xl">
                UNCOMPROMISING <br />
                EXCELLENCE.
              </h2>
              <p className="text-base md:text-xl text-muted font-medium leading-relaxed mb-12 md:mb-16 max-w-xl mx-auto lg:mx-0">
                We've redefined climate services by combining aerospace-grade precision with a concierge-level customer experience.
              </p>

              <div className="space-y-10 md:space-y-16 mb-16 md:mb-20">
                {[
                  { title: "Master Technicians", desc: "Our elite personnel undergo exhaustive certification and annual performance audits." },
                  { title: "Energy Optimization", desc: "Engineering environments that reduce carbon impact by up to 40% without compromise." },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row items-center lg:items-start gap-6 md:gap-10 group">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:border-primary/50 transition-all duration-700 shadow-2xl">
                      <Award className="text-primary md:w-[32px] md:h-[32px]" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-3xl font-black text-white mb-3 group-hover:text-primary transition-colors tracking-tight leading-none">{item.title}.</h3>
                      <p className="text-sm md:text-lg text-muted leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="flex items-center justify-center lg:justify-start gap-6 text-white font-black uppercase tracking-[0.5em] text-[10px] md:text-xs group w-full lg:w-auto">
                <span className="border-b-2 border-primary/20 group-hover:border-primary pb-2 transition-all duration-700">Brand Manifesto</span>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-700">
                  <ArrowUpRight size={18} className="md:w-[20px] md:h-[20px]" />
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
