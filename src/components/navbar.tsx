"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Specializations", href: "#services" },
  { name: "Methodology", href: "#process" },
  { name: "Portfolio", href: "#projects" },
  { name: "Expertise", href: "#why-us" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const onScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
      isScrolled ? "py-4 bg-black/60 backdrop-blur-2xl border-b border-white/5" : "py-8 bg-transparent"
    )}>
      <nav className="container-tight flex items-center justify-between">
        {/* Logo - Elite Architectural Branding */}
        <Link href="/" className="flex items-center gap-4 group relative z-10">
          <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center">
            <div className="absolute inset-0 bg-white rounded-2xl transform group-hover:rotate-45 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_0_30px_rgba(255,255,255,0.2)]" />
            <span className="relative z-10 text-black font-black text-xl md:text-2xl tracking-tighter">K</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black text-lg md:text-xl leading-none tracking-tighter uppercase">K LAWAL</span>
            <span className="text-primary font-black text-[8px] md:text-[10px] tracking-[0.4em] uppercase opacity-80">HVAC Elite</span>
          </div>
        </Link>

        {/* Desktop Navigation - Minimalist & Intentional */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-[10px] font-black uppercase tracking-[0.3em] text-muted hover:text-white transition-colors duration-500"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
          
          <button className="btn-elite btn-elite-primary shadow-2xl group">
            <span className="flex items-center gap-2">
              Book Elite <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Mobile Actions - High Fidelity */}
        <div className="flex md:hidden items-center gap-4 relative z-10">
          <a href="tel:+1234567890" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-primary active:scale-90 transition-transform">
            <Phone size={20} />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl active:scale-90 transition-transform"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu - Immersive Agency Experience */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 5%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-black flex flex-col justify-between p-10 md:p-20 overflow-hidden"
          >
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
              <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-primary/20 blur-[150px] rounded-full" />
            </div>

            <div className="relative z-10 flex flex-col gap-10 mt-20">
              <span className="text-primary font-black text-[10px] tracking-[0.5em] uppercase opacity-60">Navigation</span>
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-6xl sm:text-8xl font-black text-white hover:text-primary transition-colors tracking-tighter leading-tight"
                    >
                      {link.name}.
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="relative z-10 pt-10 border-t border-white/10 flex flex-col gap-8"
            >
              <div className="flex flex-col gap-2">
                <span className="text-muted text-[10px] font-black uppercase tracking-[0.3em]">Direct Dispatch</span>
                <a href="tel:+1234567890" className="text-2xl font-black text-white">(123) 456-7890</a>
              </div>
              <button className="w-full bg-white text-black py-8 rounded-[2rem] font-black text-2xl shadow-[0_30px_60px_rgba(255,255,255,0.1)] active:scale-95 transition-transform">
                BOOK ELITE SERVICE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
