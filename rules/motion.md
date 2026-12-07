# House motion rules

The motion every concept starts from. Built on Emil Kowalski's animation rules; his skills (`animate`, `review-animations`) do the detailed work. The starter implements these defaults in `app/motion.css` and `lib/motion/`. A twist that needs a stronger or different approach wins: record it in direction.md, and log a departure from these rules in one line in RUN.md.

## Every animation

- Names its purpose: explanation (the product doing its job), state, spatial consistency, feedback, or delight. Delight lives in the hero and the signature, not in hovers.
- Moves `transform` and `opacity`, with `clip-path` as the fourth. Entrances start from `scale(0.95)` or a short rise, never `scale(0)`. Transitions name their properties.
- Uses the house curves: `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` for entering and leaving, `--ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)` for movement on screen, plain `ease` for hover and colour, `linear` for timers and marquees. In GSAP they are `house-out`, `house-in-out`, `house-drawer`.
- Keeps UI feedback under 300ms: press 140ms at `scale(0.97)`, hover 200ms. Explanatory motion in scenes may run longer.

## The page

| Moment | Default | Starter |
|---|---|---|
| Intro | One sequence on load: nav, headline, subheadline, buttons, then the product UI rises in. Steps 120ms apart, 900ms each, a 16px rise. The headline may come in word by word. | `useIntro`, `data-intro="n"` |
| Below the fold | Reveal on scroll: 24px rise and fade, 700ms, siblings 60ms apart. The hero never reveals on scroll. | `<Reveal>` |
| Loops | Run only while on screen. A page with any loop carries the pause control. | `useLoop`, `<PauseToggle>` |
| Auto-advancing tabs | The active tab's progress bar is the timer. It holds off screen, on hover and on focus; a click stops the rotation for good. | `useAutoAdvance` |
| Scenes | One motion idea per scene, tied to the product doing its job (Kobalt's line reading a card). Scroll-scrubbed with ScrollTrigger when the reader should control the pace; pin sparingly. | GSAP ScrollTrigger |
| Hover | Subtle: colour, a 1–2px lift, a sheen. Gated by `(hover: hover) and (pointer: fine)`. | CSS |
| Scroll | Lenis, `lerp: 0.1`, on GSAP's ticker so ScrollTrigger shares its clock. Touch stays native. | `<SmoothScroll>` |
| Section snap | Opt-in. A critically damped spring that starts at the page's own speed, so a moving page only slows into its frame and never stops and restarts. Frames come from `[data-snap]`, plus the page end. Lenis Snap felt mechanical in the Hazel run: it waited about 300ms, then restarted from zero on a fixed curve. | `<SectionSnap>` |

## The signature

The signature is alive while it is on screen: it breathes, connects, loads or reacts to the pointer, slowly enough that it never competes with the headline. It pauses off screen and under the pause control. Its icons and accents reuse the same motion, so a dot-matrix icon loads the way the background lattice lights up.

## Reduced motion

Fewer and gentler, not zero. The intro becomes a 300ms fade without movement. Reveals and smooth scroll are off. Loops do not start, so each one draws a static state that still makes sense, such as the finished report rather than an empty card. Tabs stop rotating and still work. The starter handles all of this except the static states, which each scene designs.

## Checks

At the Concept gate and after each Build section, play the motion at real speed and once slowed down (DevTools animations panel). Run `review-animations` on the hero and on any scene whose motion carries the argument.
