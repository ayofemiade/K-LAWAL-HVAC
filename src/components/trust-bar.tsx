"use client";

import { motion } from "framer-motion";
import { Clock, ShieldCheck, Zap, Star, Award, Shield } from "lucide-react";

const items = [
  { icon: Clock, text: "24/7 Priority Dispatch" },
  { icon: ShieldCheck, text: "Certified Master Technicians" },
  { icon: Zap, text: "30-Minute Rapid Response" },
  { icon: Award, text: "Award-Winning Engineering" },
  { icon: Shield, text: "Elite Protection Plans" },
  { icon: Star, text: "5-Star Diamond Rated" },
];

export function TrustBar() {
  return (
    <div className="w-full bg-surface border-y border-white/5 py-16 md:py-24 overflow-hidden relative z-20">
      <div className="flex items-center">
        <motion.div
          animate={{
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 50,
              ease: "linear",
            },
          }}
          className="flex items-center gap-12 md:gap-24 whitespace-nowrap px-12"
        >
          {[...items, ...items, ...items].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 md:gap-6 group cursor-default opacity-50 hover:opacity-100 transition-all duration-700"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-700">
                <item.icon size={20} className="text-primary group-hover:scale-110 transition-transform md:w-[24px] md:h-[24px]" />
              </div>
              <span className="text-[10px] md:text-sm font-black tracking-[0.2em] md:tracking-[0.4em] uppercase text-white/80 group-hover:text-white transition-all">
                {item.text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Cinematic Edge Fades */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-96 bg-gradient-to-r from-surface via-surface/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 md:w-96 bg-gradient-to-l from-surface via-surface/80 to-transparent z-10 pointer-events-none" />
    </div>
  );
}
