"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin, Facebook, ArrowUp, ArrowRight } from "lucide-react";

const footerLinks = [
  {
    title: "Specializations",
    links: [
      { name: "Precision Cooling", href: "#" },
      { name: "Heating Excellence", href: "#" },
      { name: "Industrial Systems", href: "#" },
      { name: "Air Purification", href: "#" },
    ],
  },
  {
    title: "The Standard",
    links: [
      { name: "Our Methodology", href: "#" },
      { name: "Selected Works", href: "#" },
      { name: "Elite Careers", href: "#" },
      { name: "Brand Manifesto", href: "#" },
    ],
  },
  {
    title: "Dispatch",
    links: [
      { name: "24/7 Priority Line", href: "#" },
      { name: "Elite Protection", href: "#" },
      { name: "System Blueprint", href: "#" },
      { name: "Client Portal", href: "#" },
    ],
  },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background pt-24 md:pt-48 pb-16 md:pb-24 border-t border-white/5 relative z-10">
      <div className="container-tight">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-20 lg:gap-32 mb-32 md:mb-48">
          
          {/* Brand Architecture - Centralized for Mobile */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <Link href="/" className="inline-flex items-center gap-5 group mb-12 md:mb-16">
              <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                <div className="absolute inset-0 bg-white rounded-2xl transform group-hover:rotate-45 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
                <span className="relative z-10 text-black font-black text-2xl md:text-3xl tracking-tighter">K</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-white font-black text-xl md:text-2xl leading-none tracking-tighter uppercase">K LAWAL</span>
                <span className="text-primary font-black text-[10px] md:text-xs tracking-[0.4em] uppercase opacity-80">HVAC Elite Engineering</span>
              </div>
            </Link>
            
            <p className="text-muted font-medium text-lg md:text-2xl leading-relaxed mb-16 md:mb-24 max-w-xl mx-auto lg:mx-0 opacity-80">
              Engineering the world's most sophisticated climate ecosystems for discerning estates and industrial landmarks. The global gold standard in HVAC precision.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start gap-6">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-12 h-12 md:w-16 md:h-16 rounded-2xl border border-white/10 flex items-center justify-center text-muted hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-700 group"
                >
                  <Icon size={20} className="group-hover:scale-125 transition-transform md:w-[28px] md:h-[28px]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigational Architecture */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-16 md:gap-20 text-center sm:text-left">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h4 className="text-white font-black uppercase tracking-[0.4em] text-[10px] md:text-xs mb-10 md:mb-16 opacity-60">
                  {section.title}
                </h4>
                <ul className="space-y-6 md:space-y-10">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group flex items-center justify-center sm:justify-start gap-3 text-muted font-bold text-base md:text-xl hover:text-white transition-all duration-500"
                      >
                        <span className="group-hover:translate-x-2 transition-transform">{link.name}</span>
                        <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal & Back-to-Top Architecture */}
        <div className="pt-16 md:pt-24 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-xs md:text-sm font-black uppercase tracking-[0.3em] text-muted opacity-50">
            <span>© 2024 K LAWAL HVAC. Master Engineering.</span>
            <div className="flex items-center gap-8">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-6 text-white font-black uppercase tracking-[0.4em] text-[10px] md:text-xs"
          >
            Return to Pinnacle
            <div className="w-14 h-14 md:w-20 md:h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all duration-700 shadow-2xl">
              <ArrowUp size={20} className="group-hover:-translate-y-2 transition-transform md:w-[32px] md:h-[32px]" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
