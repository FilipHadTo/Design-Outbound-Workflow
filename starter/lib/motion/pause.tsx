"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap } from "./gsap";

const PauseContext = createContext<{ paused: boolean; toggle: () => void }>({
  paused: false,
  toggle: () => {},
});

/** One switch for all decorative motion: GSAP's global timeline and every CSS animation. */
export function PauseProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    gsap.globalTimeline.paused(paused);
    document.documentElement.toggleAttribute("data-paused", paused);
  }, [paused]);
  return (
    <PauseContext.Provider value={{ paused, toggle: () => setPaused((p) => !p) }}>
      {children}
    </PauseContext.Provider>
  );
}

export const usePaused = () => useContext(PauseContext);

/** The pause control every concept with loops carries (WCAG 2.2.2). Restyle it to the page. */
export function PauseToggle({ className = "" }: { className?: string }) {
  const { paused, toggle } = usePaused();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className={`fixed bottom-4 left-4 z-50 rounded-full border border-line bg-surface/80 px-3 py-1.5 text-xs text-muted backdrop-blur transition-colors duration-200 hover:text-ink ${className}`}
    >
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
