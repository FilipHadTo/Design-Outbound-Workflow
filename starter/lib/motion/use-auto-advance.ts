"use client";

import { useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { useInView } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Auto-advancing tabs whose progress bar is the timer: the active tab's bar runs a CSS animation
 * (.ob-timer in app/motion.css) and the next tab opens when it ends. The bar holds while the block is
 * off screen, hovered or focused, and under the pause control. A click stops the rotation for good.
 * Reduced motion: no rotation, the tabs still work.
 *
 *   const t = useAutoAdvance(3);
 *   <div {...t.rootProps}> … <button onClick={() => t.select(i)}><i {...t.timer(i)} /></button> … </div>
 */
export function useAutoAdvance(count: number, durationMs = 6000) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, 0.5);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const running = auto && !reduce;

  const select = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  const timer = (i: number) => ({
    className: "ob-timer",
    "data-state": i === index ? (running ? "running" : "done") : undefined,
    "data-hold": running && (!inView || hold) ? "" : undefined,
    style: { "--ob-timer": `${durationMs}ms` } as CSSProperties,
    onAnimationEnd: () => running && setIndex((index + 1) % count),
    "aria-hidden": true,
  });

  const rootProps = {
    ref,
    onPointerEnter: () => setHold(true),
    onPointerLeave: () => setHold(false),
    onFocus: () => setHold(true),
    onBlur: (e: FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false);
    },
  };

  return { index, select, running, rootProps, timer };
}
