"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { finishStartup } from "@/lib/startup";

const NAME = "Shivam Kumar";
const TYPE_MS = 900;
const FOUND_MS = 550;

export function Loader() {
  const overlay = useRef<HTMLDivElement>(null);
  const release = useRef<() => void>(() => {});
  const [typed, setTyped] = useState(0);
  const [time, setTime] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const found = typed >= NAME.length;

  useEffect(() => {
    const element = overlay.current;
    if (!element) return;
    const root = document.documentElement;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = root.style.overflow;
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    root.dataset.starting = "true";

    const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const restorePage = () => {
      document.body.style.overflow = previousOverflow;
      root.style.overflow = previousRootOverflow;
      delete root.dataset.starting;
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const typeMs = reduced ? 1 : TYPE_MS;
    let frame = 0;
    let start = 0;
    let exitTimer: number | undefined;
    let releaseTimer: number | undefined;
    let finished = false;

    release.current = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(frame);
      restorePage();
      resetScroll();
      setIsComplete(true);
      finishStartup();
    };
    const beginExit = () => {
      resetScroll();
      element.dataset.leaving = "true";
      // A missed animation event must not leave scrolling locked.
      releaseTimer = window.setTimeout(() => release.current(), 800);
    };
    const tick = (now: number) => {
      if (!start) {
        start = now;
        setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
      }
      if (window.scrollY !== 0) resetScroll();
      const progress = Math.min(1, (now - start) / typeMs);
      setTyped(Math.floor(progress * NAME.length));
      if (progress === 1 && exitTimer === undefined) exitTimer = window.setTimeout(beginExit, FOUND_MS);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    const fallback = window.setTimeout(() => release.current(), 4000);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(releaseTimer);
      window.clearTimeout(fallback);
      restorePage();
      window.history.scrollRestoration = previousRestoration;
      release.current = () => {};
    };
  }, []);

  if (isComplete) return null;
  const look = (typed / NAME.length) * 16 - 8;
  return (
    <div ref={overlay} data-lenis-prevent role="status" aria-label="Loading portfolio"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === "loader-fade-out") release.current();
      }}
      className="loader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-[#111111] px-6 text-[#F7F7F5]">
      <div aria-hidden="true" className="contents">
        <div className="absolute inset-x-6 top-6 flex justify-between text-sm font-medium text-white/60 md:inset-x-12 md:top-10 md:text-base">
          <span>Portfolio</span>
          <span className="tabular-nums">{time}</span>
        </div>
        <svg viewBox="0 0 120 90" className="w-[clamp(9rem,18vw,14rem)]">
          <rect x="4" y="8" width="112" height="76" rx="26" fill="#ECECEA" />
          <rect x="14" y="18" width="92" height="56" rx="18" fill="#0b0b0d" />
          <g fill="none" stroke="#4FD8F5" strokeWidth="5" strokeLinecap="round">
            {found
              ? <path d="M33 46q8-10 16 0M71 46q8-10 16 0M52 58q8 7 16 0" />
              : <path d="M41 40v10M79 40v10M56 61h8" style={{ transform: `translateX(${look}px)`, transition: "transform 120ms linear" }} />}
          </g>
        </svg>
        <div className="flex h-14 w-full max-w-[20rem] items-center gap-3 rounded-full border border-white/30 px-5 text-xl md:h-16 md:max-w-[28rem] md:px-6 md:text-2xl">
          <Search size={20} className="shrink-0 text-[#93b4f5]" />
          <span className="whitespace-nowrap">{NAME.slice(0, typed)}{!found && <span className="loader-caret" />}</span>
        </div>
        <p className="text-sm text-white/60 md:text-base">{found ? "Found him!" : "Searching..."}</p>
      </div>
    </div>
  );
}
