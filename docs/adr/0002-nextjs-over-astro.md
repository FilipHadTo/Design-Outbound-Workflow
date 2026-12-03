# Next.js for concept sites, not Astro or vanilla HTML

Concept sites are built in Next.js (static export) with Tailwind, GSAP, Lenis and Motion, adding React Three Fiber or shaders only when a twist needs them. The reference concepts were vanilla HTML and Seedglass later moved to Astro, and Astro is the usual pick for marketing pages. We chose Next.js because the main criterion is what LLMs build best, and React has the most training data and the richest ecosystem for heavy visual work. Astro's performance edge matters little for a sales concept that ships heavy motion anyway.

## Considered Options

- Astro with React islands: two paradigms (`.astro` and `.tsx`) in one site, against the goal of a simple machine.
- Vanilla HTML like the reference concepts: works, but every interactive piece is hand-rolled without the React ecosystem.
