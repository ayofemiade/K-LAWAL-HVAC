"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Jonathan Sterling",
    role: "Estate Manager",
    content: "The level of engineering precision K LAWAL brings to the table is unheard of. They didn't just fix our system; they optimized our environment.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=jonathan",
  },
  {
    name: "Sarah Montgomery",
    role: "Interior Designer",
    content: "As a designer, I appreciate their attention to detail. The vents are integrated seamlessly, and the performance is whisper-quiet.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "Michael Chen",
    role: "Tech Executive",
    content: "Rapid response and data-driven solutions. They diagnosed a multi-year issue in minutes and reduced our costs by 40%.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden border-t border-white/5">
      <div className="container-tight relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 md:mb-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black uppercase tracking-[0.6em] text-[10px] md:text-xs mb-8 md:mb-12 opacity-70"
          >
            The Reputation
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-reveal"
          >
            ELITE VOICES.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16 px-4 md:px-0">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-10 md:p-16 lg:p-20 rounded-[3rem] md:rounded-[4rem] border-white/5 relative group hover:border-primary/40 transition-all duration-700 shadow-2xl overflow-hidden flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <Quote className="absolute top-8 right-8 md:top-14 md:right-14 text-white/5 group-hover:text-primary/10 transition-colors duration-700 w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24" />
              
              <div className="flex gap-1.5 mb-8 md:mb-16">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={12} className="fill-primary text-primary drop-shadow-[0_0_10px_rgba(0,242,255,0.5)] md:w-[18px] md:h-[18px]" />
                ))}
              </div>

              <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-white font-medium leading-relaxed mb-12 md:mb-20 italic relative z-10 tracking-tight">
                "{testimonial.content}"
              </p>

              <div className="flex flex-col lg:flex-row items-center gap-5 md:gap-8 pt-8 md:pt-16 border-t border-white/10 w-full mt-auto">
                <div className="relative w-12 h-12 md:w-20 md:h-20 lg:w-24 lg:h-24 shrink-0">
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    fill
                    sizes="(max-width: 768px) 48px, 96px"
                    className="rounded-full border-2 border-primary/20 object-cover group-hover:border-primary transition-all duration-700 shadow-2xl grayscale group-hover:grayscale-0" 
                  />
                </div>
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="text-white font-black uppercase tracking-[0.3em] text-[9px] md:text-xs lg:text-sm mb-1 group-hover:text-primary transition-colors">
                    {testimonial.name}
                  </div>
                  <div className="text-muted text-[7px] md:text-[10px] lg:text-[11px] font-black uppercase tracking-[0.4em] opacity-40">
                    {testimonial.role}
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
