"use client";

import { motion } from "framer-motion";
import { Search, Wrench, CalendarCheck, Smile, ArrowRight } from "lucide-react";

const steps = [
  {
    title: "The Blueprint",
    description: "Our engineers conduct an exhaustive 50-point structural climate audit of your estate.",
    icon: Search,
    color: "bg-blue-500/5",
  },
  {
    title: "Precision Install",
    description: "Deployment of high-performance climate hardware by our master-certified elite team.",
    icon: Wrench,
    color: "bg-cyan-500/5",
  },
  {
    title: "System Tuning",
    description: "Bespoke calibration for maximum thermal efficiency and absolute whisper-quiet operation.",
    icon: CalendarCheck,
    color: "bg-indigo-500/5",
  },
  {
    title: "Gold Standard",
    description: "Formal handover of your climate ecosystem with a lifetime engineering guarantee.",
    icon: Smile,
    color: "bg-emerald-500/5",
  },
];

export function Process() {
  return (
    <section id="process" className="section-padding bg-zinc-950/40 border-t border-white/5 relative overflow-hidden">
      {/* Abstract Background Detail */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[120%] border-l border-white/5 rotate-12" />
      </div>

      <div className="container-tight relative z-10 flex flex-col items-center">
        
        {/* Elite Centered Header */}
        <div className="text-center max-w-4xl mx-auto mb-32 md:mb-56">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black uppercase tracking-[0.5em] text-[10px] md:text-xs mb-8 md:mb-10 opacity-70"
          >
            Methodology
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-reveal"
          >
            PATH TO PERFECTION.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-2xl text-muted font-medium leading-relaxed mt-10 md:mt-16 max-w-2xl mx-auto"
          >
            Every project follows our rigorous 4-step Gold Standard protocol to ensure absolute climate mastery.
          </motion.p>
        </div>

        {/* Sequential Steps - ABSOLUTE SYMMETRICAL ALIGNMENT */}
        <div className="w-full max-w-6xl space-y-24 md:space-y-56">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center group w-full"
            >
              {/* Centered Icon Unit */}
              <div className="relative mb-12 md:mb-24 flex justify-center">
                <div className={`w-20 h-20 md:w-32 md:h-32 rounded-[2rem] md:rounded-[3rem] ${step.color} border border-white/5 flex items-center justify-center relative group-hover:scale-110 transition-all duration-700 shadow-2xl`}>
                  <step.icon size={24} className="text-primary md:w-[48px] md:h-[48px]" />
                  
                  {/* Perfectly Balanced Numbering */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 md:w-16 md:h-16 bg-white text-black font-black flex items-center justify-center rounded-xl md:rounded-2xl shadow-2xl text-xs md:text-xl z-20 group-hover:-translate-y-2 transition-transform">
                    {index + 1}
                  </div>
                </div>
              </div>
              
              <div className="w-full max-w-4xl px-6">
                <h3 className="text-2xl sm:text-4xl md:text-6xl lg:text-8xl font-black text-white mb-6 md:mb-12 group-hover:text-primary transition-colors duration-500 tracking-tighter leading-none uppercase">
                  {step.title}.
                </h3>
                <p className="text-[12px] sm:text-sm md:text-xl lg:text-3xl text-muted font-medium leading-relaxed max-w-3xl mx-auto group-hover:text-white/80 transition-colors duration-700">
                  {step.description}
                </p>
                
                <div className="mt-12 md:mt-24 flex items-center justify-center gap-6 text-primary font-black uppercase tracking-[0.4em] text-[9px] md:text-xs opacity-40 group-hover:opacity-100 transition-all duration-700">
                  <div className="h-px w-12 md:w-20 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
                  <span className="border-b border-primary/20 group-hover:border-primary pb-1">Protocol Review</span>
                  <div className="h-px w-12 md:w-20 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
