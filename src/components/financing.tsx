"use client";

import { motion } from "framer-motion";
import { CreditCard, Zap, CheckCircle2 } from "lucide-react";

export function Financing() {
  return (
    <section className="py-32 relative px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative glass rounded-[40px] border-primary/20 overflow-hidden group"
        >
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(0,242,255,0.15),transparent_70%)]" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center">
            <div className="p-12 lg:p-20 lg:w-3/5">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <CreditCard className="text-primary" size={24} />
                </div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Flexible Financing</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Premium Comfort, <br />
                <span className="text-cyan-gradient">Smart Payment.</span>
              </h2>
              
              <p className="text-xl text-muted leading-relaxed mb-10 max-w-xl">
                Upgrade your climate control today with 0% interest financing for up to 24 months. Don't compromise on comfort when you can have the best.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  "0% APR for 24 Months",
                  "Instant Credit Decisions",
                  "No Hidden Fees",
                  "Flexible Monthly Plans"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-primary" />
                    <span className="font-bold text-white">{item}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-primary text-background px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all glow-primary flex items-center gap-2">
                Check Eligibility <Zap size={20} fill="currentColor" />
              </button>
            </div>
            
            <div className="lg:w-2/5 relative p-12 lg:p-0 flex justify-center">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <div className="w-64 h-80 glass rounded-3xl border-primary/30 p-8 flex flex-col justify-between transform rotate-6 hover:rotate-0 transition-transform duration-500 shadow-2xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <CreditCard className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted uppercase tracking-widest mb-1">Approved Limit</div>
                    <div className="text-3xl font-bold text-white">$15,000</div>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-64 h-80 glass rounded-3xl border-white/10 p-8 flex flex-col justify-between -rotate-6 transform hover:rotate-0 transition-transform duration-500 -z-10 blur-[1px]">
                  <div className="text-white font-bold">K LAWAL</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
