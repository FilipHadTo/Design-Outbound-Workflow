"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * The sequenced hero intro. Mark elements with data-intro="0", "1", "2"…: equal numbers start together,
 * each step 120ms after the last. `extend` adds the signature's own intro to the same timeline.
 * Reduced motion: a 300ms fade, no movement.
 */
export function useIntro(
  scope: RefObject<HTMLElement | null>,
  extend?: (tl: gsap.core.Timeline) => void,
) {
  const reduce = useReducedMotion();
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      document.documentElement.classList.add("intro-run");
      const items = gsap.utils.toArray<HTMLElement>("[data-intro]", root);
      const tl = gsap.timeline({ defaults: { ease: "house-out", duration: reduce ? 0.3 : 0.9 } });
      for (const el of items) {
        const step = Number(el.dataset.intro) || 0;
        tl.fromTo(
          el,
          { opacity: 0, y: reduce ? 0 : 16 },
          { opacity: 1, y: 0, clearProps: "transform" },
          reduce ? 0 : step * 0.12,
        );
      }
      if (!reduce) extend?.(tl);
    },
    { scope, dependencies: [reduce] },
  );
}
