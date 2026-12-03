"use client";

// Placeholder. The Concept phase replaces this with the real hero, the style tile.
import { useRef } from "react";
import { useIntro } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} className="page flex min-h-svh flex-col justify-center gap-6 py-24">
      <p data-intro="0" className="font-mono text-sm text-muted">
        Starter, hero slot
      </p>
      <h1 data-intro="1" className="max-w-3xl font-display text-6xl font-medium tracking-tight text-balance">
        The hero goes here, with the product inside.
      </h1>
      <p data-intro="2" className="max-w-xl text-lg text-muted">
        Tokens in app/tokens.css, fonts in app/fonts.ts, motion utils in lib/motion.
      </p>
      <div data-intro="3" className="mt-6 h-80 rounded-card border border-line bg-surface" />
    </section>
  );
}
