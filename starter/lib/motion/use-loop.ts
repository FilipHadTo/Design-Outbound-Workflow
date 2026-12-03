"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * A looping animation that runs only while its element is on screen.
 * `setup` builds and returns the timeline (repeat: -1 for a loop). The pause control stops it too,
 * through GSAP's global timeline. Reduced motion: setup never runs, so draw a sensible static state.
 */
export function useLoop(
  ref: RefObject<HTMLElement | null>,
  setup: (el: HTMLElement) => gsap.core.Animation,
  threshold = 0.1,
) {
  const reduce = useReducedMotion();
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduce) return;
      const anim = setup(el).pause();
      const io = new IntersectionObserver(
        ([e]) => (e.isIntersecting ? anim.play() : anim.pause()),
        { threshold },
      );
      io.observe(el);
      return () => io.disconnect();
    },
    { scope: ref, dependencies: [reduce] },
  );
}
