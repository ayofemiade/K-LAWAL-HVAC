"use client";

import { useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustBar } from "@/components/trust-bar";
import { Services } from "@/components/services";
import { WhyChooseUs } from "@/components/why-choose-us";
import { WorkShowcase } from "@/components/work-showcase";
import { Testimonials } from "@/components/testimonials";
import { Process } from "@/components/process";
import { ServiceArea } from "@/components/service-area";
import { FAQ } from "@/components/faq";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let requestRef: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        const { clientX, clientY } = e;
        requestRef = requestAnimationFrame(() => {
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate3d(-50%, -50%, 0)`;
          }
        });
      }
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef);
    };
  }, []);

  return (
    <main className="relative bg-background">
      {/* Custom Cursor Glow - Optimized with requestAnimationFrame & hardware acceleration */}
      <div 
        ref={cursorRef}
        className="cursor-glow hidden md:block" 
        style={{ position: 'fixed', top: 0, left: 0 }}
      />
      
      {/* Global Grainy Texture Overlay */}
      <div className="grain" />
      
      <Navbar />
      
      {/* Content wrapper with hardware acceleration and paint containment */}
      <div className="relative z-10 bg-background shadow-[0_50px_100px_rgba(0,0,0,0.5)]">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <WorkShowcase />
        <WhyChooseUs />
        <ServiceArea />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </div>

      {/* Parallax Footer Reveal */}
      <div className="relative z-0">
        <div className="sticky bottom-0 w-full h-[600px] md:h-[500px]">
          <Footer />
        </div>
      </div>
    </main>
  );
}
