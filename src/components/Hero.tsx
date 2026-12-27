"use client";

import { MultilingualGreeting } from "@/components/MultilingualGreeting";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import portrait from "../../public/shivam-portrait-3d-original.png";
import { MagneticButton } from "@/components/MagneticButton";
import { useStartupComplete } from "@/lib/startup";

export function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const startupComplete = useStartupComplete();

  useLayoutEffect(() => {
    const hero = container.current;
    if (!hero || !startupComplete) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .fromTo(".hero-cursive", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 0)
        .fromTo(".hero-portrait", { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4 }, 0.15)
        .fromTo(".hero-text-left", { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1 }, 0.35)
        .fromTo(".hero-text-right", { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1 }, 0.45);
    }, hero);

    media.add("(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      // Separate depth layers keep pointer motion independent of the entrance animation.
      const background = hero.querySelector(".hero-depth-background");
      const portraitLayer = hero.querySelector(".hero-depth-portrait");
      gsap.set([background, portraitLayer], { willChange: "transform", force3D: true });
      gsap.set(portraitLayer, { transformPerspective: 1200, transformOrigin: "50% 65%" });

      const backgroundX = gsap.quickTo(background, "x", { duration: 1.2, ease: "power3.out" });
      const backgroundY = gsap.quickTo(background, "y", { duration: 1.2, ease: "power3.out" });
      const portraitX = gsap.quickTo(portraitLayer, "x", { duration: 0.9, ease: "power3.out" });
      const portraitY = gsap.quickTo(portraitLayer, "y", { duration: 0.9, ease: "power3.out" });
      const tiltX = gsap.quickTo(portraitLayer, "rotationX", { duration: 1.1, ease: "power3.out" });
      const tiltY = gsap.quickTo(portraitLayer, "rotationY", { duration: 1.1, ease: "power3.out" });

      const moveLayers = (x: number, y: number) => {
        backgroundX(x * -36);
        backgroundY(y * -20);
        portraitX(x * 24);
        portraitY(y * 14);
        tiltX(y * -1.8);
        tiltY(x * 2.5);
      };
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const bounds = hero.getBoundingClientRect();
        const x = gsap.utils.clamp(-1, 1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
        const y = gsap.utils.clamp(-1, 1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
        moveLayers(x, y);
      };
      const reset = () => moveLayers(0, 0);
      hero.addEventListener("pointermove", onPointerMove, { passive: true });
      hero.addEventListener("pointerleave", reset);
      hero.addEventListener("pointercancel", reset);
      window.addEventListener("blur", reset);
      return () => {
        hero.removeEventListener("pointermove", onPointerMove);
        hero.removeEventListener("pointerleave", reset);
        hero.removeEventListener("pointercancel", reset);
        window.removeEventListener("blur", reset);
      };
    }, hero);

    return () => media.revert();
  }, [startupComplete]);

  return (
    <section id="hero" ref={container} data-intro-pending={!startupComplete} className="relative w-screen left-1/2 -translate-x-1/2 min-h-0 xl:min-h-[100svh] flex flex-col items-center justify-start xl:justify-end pt-[150px] sm:pt-[175px] xl:pt-0 overflow-hidden bg-background">

      {/* Background Cursive Text */}
      <div className="absolute top-[80px] xl:top-[11svh] w-full flex justify-center pointer-events-none z-0 px-4">
        <p aria-hidden="true" className="hero-cursive font-display text-[3.25rem] sm:text-[4.5rem] xl:text-[min(11vw,16svh)] italic font-light text-foreground/30 tracking-tighter leading-none whitespace-nowrap">
          <span className="hero-depth-background inline-block"><MultilingualGreeting active={startupComplete} /></span>
        </p>
      </div>

      {/* Main Portrait */}
      <div className="hero-portrait relative z-10 w-full max-w-[340px] xl:max-w-[min(650px,64svh)] flex-none flex justify-center items-end mt-0 mask-image-bottom-fade">
        <div className="hero-depth-portrait w-full">
        <Image
          src={portrait}
          alt="Shivam Kumar"
          sizes="(min-width: 1280px) 650px, 340px"
          loading="eager"
          fetchPriority="high"
          className="w-full h-auto object-contain drop-shadow-2xl mix-blend-multiply contrast-[1.05]"
        />
        </div>
      </div>

      {/* Responsive Text Container */}
      <div className="w-full max-w-[1480px] flex flex-col xl:block z-20 px-6 sm:px-12 -mt-[72px] xl:mt-0 pb-8 pt-0 xl:p-0 shrink-0">

        {/* Left / Top Text */}
        <div className="hero-text-left mt-0 xl:absolute xl:bottom-[8%] xl:left-24 flex flex-col items-start mb-2 xl:mb-0">
          <h1 className="hero-depth-name font-display text-[3.5rem] leading-[0.9] xl:text-[clamp(4rem,7.5vw,6.5rem)] font-bold tracking-tight xl:leading-[0.85] uppercase text-foreground">
            I'M <br /> SHIVAM<span className="sr-only"> Kumar</span>
          </h1>
        </div>

        {/* Right / Bottom Text */}
        <div className="hero-text-right xl:absolute xl:bottom-[8%] xl:right-[240px] flex flex-col items-start xl:text-left">
          <h2 className="font-display text-[1.1rem] leading-snug xl:text-[clamp(1.2rem,2.2vw,2.2rem)] font-bold tracking-tight xl:leading-tight uppercase text-foreground/80 xl:text-foreground xl:max-w-[300px]">
            Product <span className="xl:hidden">•</span><br className="hidden xl:block"/> Growth <span className="xl:hidden">•</span><br className="hidden xl:block"/> Analytics
          </h2>
          <p className="mt-4 max-w-[260px] text-sm leading-relaxed text-foreground/70">
            Bringing hands-on experience in entrepreneurship, marketing and operations to product and growth problems.
          </p>
          <MagneticButton className="mt-5">
            <a href="/shivam-resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-btn nav-btn-menu nav-btn-lg">
              <span className="nav-roll"><span data-text="View résumé">View résumé</span></span>
              <span className="nav-icon"><ArrowRight size={18} aria-hidden="true" /></span>
            </a>
          </MagneticButton>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-bottom-fade {
          -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
          mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
        }
      `}} />
    </section>
  );
}
