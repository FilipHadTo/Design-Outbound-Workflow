# Concept site

Copied from the `ob` engine's starter. Next.js static export (`npm run build` writes `out/`), Tailwind 4, GSAP, Lenis, Motion.

| Where | What |
|---|---|
| `app/tokens.css` | Token slot: brand colours, radius, page width. The Concept phase fills it. |
| `app/fonts.ts` | Font slot, through next/font. |
| `app/motion.css`, `lib/motion/` | House motion from the engine's `rules/motion.md`: `useIntro`, `useLoop`, `Reveal`, `useAutoAdvance`, `PauseToggle`, `SmoothScroll`, the house curves. `SectionSnap` is opt-in: mount it inside `SmoothScroll` and mark frames with `data-snap`. |
| `app/icon.svg` | Favicon placeholder. Replace it with the lead's mark; the house check fails until then. |
| `components/sections/` | One file per section, in outline order. `Hero.tsx` is a placeholder until the Concept phase. |
| `components/masterborn/` | MasterBorn block and footer, kit v2.1. Fill the `pitch` and `contact` props in `app/page.tsx`; keep it last on the page. |
| `scripts/house-check.mjs` | `npm run ship-check` builds and fails on a missing noindex, a missing footer, a form, or starter placeholders, the favicon included (ADR 0008). |

Noindex lives in three places, all required: the robots metadata in `app/layout.tsx`, `public/robots.txt`, and the `X-Robots-Tag` header in `vercel.json`.
