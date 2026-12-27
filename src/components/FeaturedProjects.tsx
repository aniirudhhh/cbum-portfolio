"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import { ArrowRight, FileText } from "lucide-react";
import { InfoModal } from "@/components/InfoModal";
import { LightBiteVisual, NumeroUnoVisual, ZeptoAssistVisual } from "@/components/ProjectVisuals";

interface ProjectItem {
  id: string;
  title: string;
  role: string;
  timeline?: string;
  problem: string;
  execution: string;
  impact: string;
  tags: string[];
  badge: string;
  visualComponent: React.ComponentType;
}

const projects: ProjectItem[] = [
  {
    id: "lightbite",
    title: "LightBite",
    role: "Co-Founder",
    timeline: "Mar 2025 - Aug 2025",
    problem: "Bring street food vendors online for working professionals living in PGs and hostels.",
    execution: "Ran customer interviews, redesigned the ordering flow in Figma, and used sales data to promote the top 5 combos.",
    impact: "Served 300+ customers in 6 months and raised average order value by 22%.",
    tags: ["Customer Interviews", "Figma", "Google Sheets", "Vendor Coordination"],
    badge: "Founder Case Study",
    visualComponent: LightBiteVisual,
  },
  {
    id: "numerouno",
    title: "Numero Uno",
    role: "Digital Marketing Intern (Dec 2025 - Mar 2026), Growth & Operations Associate (Sept 2026 - Nov 2026)",
    problem: "Client brands needed search content, and the agency's own website needed clear priorities.",
    execution: "Published articles, tested Meta ads, built Looker Studio dashboards and planned the website restructuring.",
    impact: "The winning ad variant improved click-through rate by about 14% (relative). The dashboards helped decide which pages to fix first.",
    tags: ["GA4", "Looker Studio", "AEO/GEO", "Meta Ads", "WordPress", "Figma"],
    badge: "Growth & Operations Case Study",
    visualComponent: NumeroUnoVisual,
  },
  {
    id: "zeptoassist",
    title: "ZeptoAssist AI",
    role: "Concept & Prototype",
    timeline: "May 2026 - June 2026",
    problem: "Public reviews showed problems with Zepto's support after an order.",
    execution: "Grouped the reviews into 5 problems, wrote a PRD with refund rules, fraud checks and human escalation, and built a front-end prototype in Lovable.dev.",
    impact: "A clickable front-end prototype with mock order data, plus a plan for metrics, A/B testing and a phased rollout. It is a prototype, not a live product.",
    tags: ["PRD Writing", "LLM & RAG Concepts", "Lovable.dev", "Figma", "A/B Testing"],
    badge: "AI Product Case Study",
    visualComponent: ZeptoAssistVisual,
  }
];

export function FeaturedProjects() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Sticky layout on desktop handled by Tailwind CSS (`sticky top-32`).
  }, []);

  return (
    <section ref={containerRef} id="projects" className="py-14 md:py-24 border-t border-[rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="flex flex-col mb-10 md:mb-24">
        <div className="px-4 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-xs font-bold normal-case md:uppercase tracking-normal md:tracking-wider mb-8 self-start bg-black/5 dark:bg-white/10 text-foreground">
          Case Studies & Flagship Work
        </div>
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
          containerClassName="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground m-0 max-w-3xl leading-[1.1]"
        >
          Featured Work: Proof of Execution.
        </ScrollReveal>
        <p className="mt-4 text-base md:text-lg text-foreground/70 max-w-2xl leading-relaxed">
          From co-founding a food venture to digital growth, operations and a concept & prototype, each project reflects structured thinking and clear execution.
        </p>
      </div>

      {/* Case Study Cards List */}
      <div className="flex flex-col gap-14 md:gap-40">
        {projects.map((project, index) => {
          const Visual = project.visualComponent;

          return (
            <div key={index} className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start relative">

              {/* Left Column (Sticky on Desktop) */}
              <div className="w-full min-w-0 lg:w-[38%] lg:sticky lg:top-32 flex flex-col gap-4 sm:gap-6">
                <div>
                  <span className="font-sans text-xs md:text-[11px] font-bold normal-case md:uppercase tracking-normal md:tracking-widest text-muted block mb-2">
                    {project.badge}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tighter normal-case md:uppercase mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm font-semibold tracking-normal md:tracking-wider normal-case md:uppercase text-foreground/60">
                    {project.role}{project.timeline ? ` • ${project.timeline}` : ""}
                  </p>
                </div>

                {/* Skill & Framework Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 bg-black/5 dark:bg-white/10 text-foreground/80 rounded-full font-sans text-xs md:text-[11px] font-semibold tracking-normal md:tracking-wider normal-case md:uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Deep Dive Action Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="nav-btn nav-btn-menu nav-btn-lg w-full sm:w-auto justify-between sm:justify-start"
                  >
                    <span className="nav-roll"><span data-text="Read Full Case Study">Read Full Case Study</span></span>
                    <span className="nav-icon"><ArrowRight size={18} aria-hidden="true" /></span>
                  </button>
                </div>
              </div>

              {/* Right Column (Scrolls past) */}
              <div className="w-full min-w-0 lg:w-[62%] flex flex-col gap-4 sm:gap-6 lg:gap-8">

                {/* Visual Summary Panel */}
                <Visual />

                {/* Narrative Breakdown Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 bg-card-soft p-4 sm:p-6 lg:p-8 rounded-2xl md:rounded-[24px] thin-border">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs md:text-[11px] font-sans font-bold tracking-normal md:tracking-widest normal-case md:uppercase text-muted border-b border-border pb-2">
                      01. Problem
                    </span>
                    <p className="text-sm md:text-base font-normal text-foreground/80 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs md:text-[11px] font-sans font-bold tracking-normal md:tracking-widest normal-case md:uppercase text-muted border-b border-border pb-2">
                      02. What I did
                    </span>
                    <p className="text-sm md:text-base font-normal text-foreground/80 leading-relaxed">
                      {project.execution}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2 pt-3 border-t border-border">
                    <span className="text-xs md:text-[11px] font-sans font-bold tracking-normal md:tracking-widest normal-case md:uppercase text-muted">
                      03. Result
                    </span>
                    <p className="text-base md:text-lg font-medium text-foreground leading-relaxed mt-1">
                      {project.impact}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Deep Dive Obsidian Glass InfoModal */}
      <InfoModal
        wide
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
        badge={activeModalProject?.badge || "Case Study"}
        title={activeModalProject?.title || ""}
        detail={
          activeModalProject && (
            <div className="flex flex-col gap-3 text-left font-sans">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <h4 className="font-display text-sm sm:text-base font-bold text-white mb-2 flex items-center gap-2">
                    <FileText size={15} className="text-white/60 shrink-0" /> 01. Problem
                  </h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {activeModalProject.problem}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <h4 className="font-display text-sm sm:text-base font-bold text-white mb-2 flex items-center gap-2">
                    <FileText size={15} className="text-white/60 shrink-0" /> 02. What I did
                  </h4>
                  <p className="text-sm text-white/75 leading-relaxed">
                    {activeModalProject.execution}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <h4 className="font-display text-sm sm:text-base font-bold text-white mb-2 flex items-center gap-2">
                    <FileText size={15} className="text-white/60 shrink-0" /> 03. Result
                  </h4>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {activeModalProject.impact}
                  </p>
                </div>
              </div>
            </div>
          )
        }
      />
    </section>
  );
}
