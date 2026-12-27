"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaWordpress,
  FaFigma,
  FaMeta,
  FaChartPie,
  FaChartColumn,
  FaMagnifyingGlassChart,
  FaTableCells,
  FaFileLines,
  FaCodeBranch,
  FaRobot
} from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

// Aligned with the current toolkit and résumé
const icons = [
  { Icon: FaChartPie, color: "#E37400", name: "GA4" },
  { Icon: FaChartColumn, color: "#4285F4", name: "Looker Studio" },
  { Icon: FaMagnifyingGlassChart, color: "#34A853", name: "Google Search Console" },
  { Icon: FaTableCells, color: "#0F9D58", name: "Google Sheets" },
  { Icon: FaMeta, color: "#0468FF", name: "Meta Ads Manager" },
  { Icon: FaFigma, color: "#F24E1E", name: "Figma" },
  { Icon: FaWordpress, color: "#21759B", name: "WordPress" },
  { Icon: FaRobot, color: "#412991", name: "Claude & ChatGPT" },
  { Icon: FaFileLines, color: "#52525B", name: "PRD Writing" },
  { Icon: FaCodeBranch, color: "#0EA5E9", name: "A/B Testing" },
];

export function ToolStrip() {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rowRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Create the marquee timeline
    const tl = gsap.to(rowRef.current, {
      xPercent: -50,
      ease: "none",
      duration: 30, // base slow speed
      repeat: -1,
    });

    // Speed up on scroll
    let scrollTimeout: NodeJS.Timeout;
    
    // Use ScrollTrigger to detect scroll velocity globally
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        // self.getVelocity() returns pixels per second
        const velocity = Math.abs(self.getVelocity());
        
        // Map velocity to a timeScale modifier (1 is normal speed, increases as you scroll faster)
        const targetTimeScale = 1 + velocity / 500;
        
        // Smoothly tween to the target speed
        gsap.to(tl, {
          timeScale: Math.min(targetTimeScale, 8), // cap at 8x speed
          duration: 0.2,
          overwrite: true
        });

        // Reset back to normal speed when scrolling stops
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          gsap.to(tl, {
            timeScale: 1,
            duration: 0.5,
            overwrite: true
          });
        }, 100);
      }
    });

    return () => {
      clearTimeout(scrollTimeout);
      trigger.kill();
      gsap.killTweensOf(tl);
      tl.kill();
    };
  }, []);

  return (
    <section className="w-full py-10 md:py-16 flex justify-center relative overflow-hidden bg-background">
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

      {/* The scrolling container */}
      <div 
        ref={rowRef}
        className="flex flex-nowrap w-max items-center"
      >
        {/* We render the set twice to allow seamless looping (gsap shifts by 50%) */}
        {[...icons, ...icons].map((item, index) => {
          const { Icon, color, name } = item;
          return (
            <div 
              key={index} 
              className="flex flex-col items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 mx-6 md:mx-10 group"
              style={{ color: color }}
              title={name}
            >
              <Icon className="w-8 h-8 md:w-12 md:h-12 transform group-hover:scale-110 transition-transform duration-300" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
