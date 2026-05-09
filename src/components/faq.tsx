"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What defines the K LAWAL Gold Standard?",
    answer: "Our uncompromising 4-step protocol combining aerospace-grade engineering, master-certified personnel, and a lifetime performance guarantee.",
  },
  {
    question: "How rapid is your emergency response?",
    answer: "For Elite Plan members, we guarantee a master technician on-site within 30 minutes of the dispatch request, 24/7/365.",
  },
  {
    question: "Do you integrate with smart home systems?",
    answer: "Absolutely. We specialize in seamless integration with Crestron, Control4, and Lutron ecosystems for centralized mastery.",
  },
  {
    question: "What is your energy efficiency rating?",
    answer: "Our systems are engineered to exceed SEER2 standards by up to 30%, typically reducing utility costs by 40%.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-zinc-950/40 relative overflow-hidden border-t border-white/5">
      <div className="container-tight relative z-10">
        
        {/* Elite Header Architecture */}
        <div className="text-center max-w-4xl mx-auto mb-20 md:mb-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-black uppercase tracking-[0.6em] text-[9px] md:text-xs mb-8 md:mb-12 opacity-60"
          >
            The Protocol
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-reveal"
          >
            CLARITY.
          </motion.h2>
        </div>

        {/* Sophisticated Accordion Grid */}
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-10 px-4 md:px-0">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-white/5"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-center group transition-all duration-500 relative"
              >
                <div className="p-10 md:p-16 lg:p-24 flex flex-col items-center min-h-[140px] md:min-h-0 justify-center">
                  <span className="text-[8px] md:text-[11px] font-black uppercase tracking-[0.5em] text-primary opacity-40 mb-4 md:mb-8">Step 0{index + 1}</span>
                  <h3 className="text-[11px] sm:text-2xl md:text-4xl font-black text-white group-hover:text-primary transition-colors tracking-[0.05em] leading-relaxed md:leading-tight uppercase max-w-[80%] mx-auto transition-all duration-500">
                    {faq.question}
                  </h3>
                  
                  {/* Absolute Positioned Icon for Mobile Centering Balance */}
                  <div className={cn(
                    "absolute top-8 right-8 md:top-14 md:right-14 lg:top-20 lg:right-20 w-8 h-8 md:w-14 md:h-14 lg:w-16 lg:h-16 shrink-0 rounded-xl md:rounded-2xl flex items-center justify-center border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    openIndex === index ? "bg-primary border-primary text-black rotate-90" : "bg-white/5 border-white/10 text-white group-hover:border-primary/40 group-hover:scale-110"
                  )}>
                    {openIndex === index ? <Minus size={14} className="md:w-6 md:h-6" /> : <Plus size={14} className="md:w-6 md:h-6" />}
                  </div>
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-10 md:px-16 lg:px-24 pb-12 md:pb-20 lg:pb-24 text-center flex flex-col items-center">
                      <div className="h-px w-20 bg-white/10 mb-8 md:mb-12" />
                      <p className="text-[10px] sm:text-lg md:text-2xl lg:text-3xl text-muted leading-relaxed font-medium max-w-2xl">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
