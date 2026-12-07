"use client";

// House section snap. Opt-in: the starter page does not snap. To enable it, mount <SectionSnap /> once anywhere
// inside <SmoothScroll> (app/page.tsx is the usual place) and mark the frames with data-snap (options below).
// Without data-snap elements the only frame is the page's end. It does nothing under reduced motion.

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import type Lenis from "lenis";
import type { VirtualScrollData } from "lenis";
import { useReducedMotion } from "./use-reduced-motion";

const MERGE = 48; // points closer than this are one point, the later one kept (a section's start, the page's end)
const TALL = 0.25; // a section overflowing the viewport by more than this share also gets an end point
const QUIET = 120; // ms without wheel input that ends a gesture
const TAIL_GAP = 60; // ms: trackpad inertia arrives every frame; a longer gap is a new gesture
const LOCK = 320; // ms after a commit in which input is still the same gesture: a finger speeding up, not a new swipe
// Glue: a gesture pulls the page off its frame at RUBBER of the wheel's distance, and commits to the next frame
// once it has carried COMMIT of the way there (at most COMMIT_MAX px). Short of that, the page springs back.
const RUBBER = 0.32;
const COMMIT = 0.2;
const COMMIT_MAX = 100;
// One critically damped spring moves the page (no overshoot: an overshooting page reads as a bug). Its rate ω, in
// 1/s, is SNAP toward a frame (settles 95% of the way in ~0.7s) and FOLLOW in a free stretch, where it tracks
// the wheel like plain smooth scroll. It rises when the page arrives faster than ω allows, so it never overshoots.
const SNAP = 7;
const FOLLOW = 11;
const MAX_RATE = 24;

type Point = { y: number; free: boolean };

/** Document top of an element from its offsets, so a section's own entrance transform never moves its point. */
function docTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/** Snap points from [data-snap] elements and the page's end, sorted, inside the scroll range. A point marked free
 * (data-snap-free) leaves the stretch from the point before it to itself as free scroll. */
function measure(limit: number): Point[] {
  const vh = window.innerHeight;
  const raw: Point[] = [];
  document.querySelectorAll<HTMLElement>("[data-snap]").forEach((el) => {
    const top = docTop(el);
    const h = el.offsetHeight;
    const gap = Number(el.dataset.snapGap ?? 0);
    const free = el.dataset.snapFree !== undefined;
    // a bare data-snap renders as "true" in React, so anything but start/center/end means the default
    const given = (el.dataset.snap ?? "").split(" ").filter((a) => a === "start" || a === "center" || a === "end");
    const aligns = given.length ? given : h - vh > vh * TALL ? ["start", "end"] : ["start"];
    if (aligns.includes("start")) raw.push({ y: top - gap, free });
    if (aligns.includes("center")) raw.push({ y: top + h / 2 - vh / 2, free });
    if (aligns.includes("end")) raw.push({ y: top + h - vh + gap, free });
  });
  raw.push({ y: limit, free: false });
  return raw
    .map((p) => ({ ...p, y: Math.round(Math.min(Math.max(p.y, 0), limit)) }))
    .sort((a, b) => a.y - b.y)
    .filter((p, i, all) => i === all.length - 1 || all[i + 1].y - p.y > MERGE);
}

type Aim = { to: number; frame: boolean; free: boolean };

/**
 * Where the page heads while a gesture has carried the wheel to `at`, moving in `dir`. In a free stretch, `at`
 * itself. Otherwise the page leaves the frame behind it with a rubber pull, and heads for the frame ahead once
 * the gesture has carried far enough.
 */
function aim(points: Point[], at: number, dir: number): Aim {
  const first = points[0].y;
  const last = points[points.length - 1].y;
  if (at <= first) return { to: first, frame: true, free: false };
  if (at >= last) return { to: last, frame: true, free: false };
  const i = points.findIndex((p) => p.y > at);
  const lo = points[i - 1].y;
  const hi = points[i].y;
  if (points[i].free) return { to: at, frame: false, free: true };
  const from = dir < 0 ? hi : lo;
  const ahead = dir < 0 ? lo : hi;
  const pulled = Math.abs(at - from);
  if (pulled >= Math.min((hi - lo) * COMMIT, COMMIT_MAX)) return { to: ahead, frame: true, free: false };
  return { to: from + (at - from) * RUBBER, frame: false, free: false };
}

/** The frame nearest to y outside a free stretch; y itself inside one. */
function rest(points: Point[], y: number) {
  const i = points.findIndex((p) => p.y > y);
  if (i > 0 && points[i].free) return y;
  let best = points[0].y;
  for (const p of points) if (Math.abs(p.y - y) < Math.abs(best - y)) best = p.y;
  return best;
}

/**
 * Section snap on Lenis, wheel and trackpad only. The wheel never moves the page directly: it moves an aim, and
 * one critically damped spring carries the page to it, so speed never jumps and the page never stalls between a
 * gesture and its snap. During a gesture the page gives a little (the glue), then, once the gesture has gone far
 * enough, heads for the next frame at once, still mid-gesture; the rest of that gesture, a trackpad's inertia
 * included, is spent. A gesture that stops short springs back. A new gesture, even mid-flight, aims on from where
 * the last one was heading.
 *
 * Frames come from [data-snap] elements:
 *   data-snap            the element's top, and its end too when it is much taller than the viewport
 *   data-snap="end"      the element's bottom at the viewport's bottom; "start end" gives both
 *   data-snap="center"   the element's middle at the viewport's middle
 *   data-snap-gap="56"   breathing room in px: start points sit that far above the top, end points that far
 *                        below the bottom
 *   data-snap-free       scroll is free from the point before up to this element's point: no snap lands there
 * plus the page's end, rebuilt when the page or the viewport resizes. Touch, keyboard and the scrollbar stay
 * native. Under reduced motion the snap is off, and so is Lenis.
 */
export function SectionSnap() {
  const lenis = useLenis();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!lenis || reduce) return;
    const l: Lenis = lenis;
    let points = measure(l.limit);

    // the spring
    let x = l.animatedScroll; // where the page is
    let v = 0; // px/s
    let target = x;
    let rate = SNAP;
    let raf = 0;
    let lastT = 0;

    const step = (now: number) => {
      const dt = Math.min((now - lastT) / 1000, 1 / 20);
      lastT = now;
      const d = x - target; // offset from the target
      // arriving faster than the rate allows would overshoot: raise the rate to the arrival speed
      const w = d * v < 0 ? Math.min(MAX_RATE, Math.max(rate, Math.abs(v / d))) : rate;
      // exact step of a critically damped spring: x(t) = (d + (v + w d) t) e^(-w t)
      const e = Math.exp(-w * dt);
      const c = v + w * d;
      const nd = (d + c * dt) * e;
      v = (c - w * (d + c * dt)) * e;
      x = target + nd;
      if (Math.abs(nd) < 0.4 && Math.abs(v) < 6) {
        x = target;
        v = 0;
      }
      l.scrollTo(x, { immediate: true, force: true });
      raf = x === target ? 0 : requestAnimationFrame(step);
    };
    const drive = (to: number, w: number) => {
      target = Math.min(Math.max(to, 0), l.limit);
      rate = w;
      if (raf) return;
      x = l.animatedScroll; // the page may have moved by keyboard, scrollbar or an anchor since
      v = 0;
      lastT = performance.now();
      raf = requestAnimationFrame(step);
    };

    // the gesture
    let active = false;
    let wheel = 0; // where the wheel has carried the aim this gesture
    let dir = 0;
    let committed = false; // the gesture has picked its frame; the rest of it is spent
    let committedAt = 0;
    let lastWheel = 0;
    let lastD = 0;
    let quiet = 0;

    const end = () => {
      window.clearTimeout(quiet);
      active = false;
      if (committed || aim(points, wheel, dir).free) return; // a free stretch keeps its place
      // short of a commit the rubber pull springs back to the frame it left
      const i = points.findIndex((p) => p.y > wheel);
      drive(dir < 0 ? points[i].y : points[i - 1].y, SNAP);
    };

    l.options.virtualScroll = ({ deltaY, event }: VirtualScrollData) => {
      if (!event.type.includes("wheel") || (event as WheelEvent).ctrlKey || l.isStopped || l.isLocked) return true;
      if (event.cancelable) event.preventDefault();
      if (!points.length || !deltaY) return false;

      const now = performance.now();
      const gap = now - lastWheel;
      const d = Math.abs(deltaY);
      const sign = Math.sign(deltaY);
      // the same gesture: input without a pause, in the same direction, not rising again after a fade (inertia
      // fades; a fresh swipe on a trackpad rises out of it)
      const tail = gap < TAIL_GAP && sign === Math.sign(lastD) && d <= Math.abs(lastD) * 1.25 + 2;
      const fresh = !active || sign !== dir || (committed && !tail && now - committedAt > LOCK);
      lastWheel = now;
      lastD = deltaY;

      if (fresh) {
        active = true;
        committed = false;
        dir = sign;
        wheel = raf ? target : l.animatedScroll; // a gesture mid-flight aims on from where the page was heading
        const r = rest(points, wheel);
        if (Math.abs(r - wheel) < 2) wheel = r;
      }
      window.clearTimeout(quiet);
      quiet = window.setTimeout(end, QUIET);
      if (committed) return false;

      const was = wheel;
      wheel = Math.min(Math.max(wheel + deltaY, 0), l.limit);
      let a = aim(points, wheel, dir);
      // leaving a free stretch, the frame at its edge catches the gesture, so a fling through it stops there
      if (!a.free && aim(points, was, dir).free) {
        const edge = dir > 0 ? points.find((p) => p.y > was)! : [...points].reverse().find((p) => p.y <= was)!;
        if (Math.abs(edge.y - was) > 2) a = { to: edge.y, frame: true, free: false }; // not when it starts there
      }
      if (a.frame) {
        committed = true;
        committedAt = now;
      }
      drive(a.to, a.free ? FOLLOW : SNAP);
      return false;
    };

    let t = 0;
    const rebuild = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => (points = measure(l.limit)), 150);
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(document.body);
    window.addEventListener("resize", rebuild);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.clearTimeout(quiet);
      ro.disconnect();
      window.removeEventListener("resize", rebuild);
      l.options.virtualScroll = undefined;
    };
  }, [lenis, reduce]);

  return null;
}
