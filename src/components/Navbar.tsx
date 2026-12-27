"use client";

import { NavbarWordmark } from "@/components/NavbarWordmark";

import { useEffect, useState, useSyncExternalStore } from "react";
import { KineticNavigation } from "@/components/ui/sterling-gate-kinetic-navigation";
import { openCommandPalette } from "@/components/CommandPalette";
import { Search } from "lucide-react";

const subscribeShortcut = () => () => {};
const getShortcutLabel = () => (/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? "⌘K" : "Ctrl K");

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const shortcutLabel = useSyncExternalStore(subscribeShortcut, getShortcutLabel, () => "⌘K");
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav aria-label="Main navigation" className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md py-3 md:py-4 shadow-sm" : "bg-transparent py-4 md:py-8"}`}>
        <div className="max-w-[1480px] mx-auto px-4 md:px-8 lg:px-12 flex justify-between items-center">
          <NavbarWordmark />
          <div className="flex items-center gap-2 md:gap-3">
            {/* Quick Command Palette Trigger */}
            <button
              type="button"
              onClick={() => openCommandPalette()}
              aria-label="Open command palette"
              className="nav-btn nav-btn-search"
            >
              <span className="nav-icon"><Search size={15} aria-hidden="true" /></span>
              <span className="nav-roll"><span data-text="Search">Search</span></span>
              <kbd className="nav-kbd">{shortcutLabel}</kbd>
            </button>

            <KineticNavigation />
          </div>
        </div>
      </nav>

    </>
  );
}
