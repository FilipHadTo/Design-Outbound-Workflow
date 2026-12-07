// House check (ADR 0008): run after `next build`. Fails when the exported site could be indexed,
// lacks the MasterBorn footer, carries a form, or still shows starter placeholders (hero, footer name, favicon).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const problems = [];
if (!existsSync(out)) {
  console.error("No out/ folder. Run `npm run build` first.");
  process.exit(1);
}

const html = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) html.push(p);
  }
};
walk(out);

const robots = existsSync(join(out, "robots.txt")) ? readFileSync(join(out, "robots.txt"), "utf8") : "";
if (!/Disallow:\s*\/\s*$/m.test(robots)) problems.push("robots.txt must contain `Disallow: /`.");

const vercel = existsSync("vercel.json") ? readFileSync("vercel.json", "utf8") : "";
if (!vercel.includes("X-Robots-Tag")) problems.push("vercel.json must send the X-Robots-Tag noindex header.");

for (const file of html) {
  const page = readFileSync(file, "utf8").replaceAll("<!-- -->", "");
  const isIndex = /(^|\/)index\.html$/.test(file);
  if (!/<meta name="robots" content="[^"]*noindex/.test(page)) problems.push(`${file}: no robots noindex meta.`);
  if (/<form[\s>]/i.test(page)) problems.push(`${file}: contains a <form>. Concepts collect no data.`);
  if (isIndex) {
    if (!page.includes("data-mb-footer")) problems.push(`${file}: no MasterBorn footer.`);
    if (/Concept prepared for Company by/.test(page)) problems.push(`${file}: footer still names "Company".`);
    if (/Starter, hero slot/.test(page)) problems.push(`${file}: starter placeholder hero is still there.`);
  }
}

// The favicon: the starter ships a placeholder app/icon.svg, marked with ob:starter-placeholder-icon.
const icons = ["app/icon.svg", "app/icon.png", "app/icon.ico", "app/favicon.ico"].filter((f) => existsSync(f));
if (!icons.length) problems.push("No favicon: add the lead's mark as app/icon.svg (or icon.png, favicon.ico).");
else if (existsSync("app/icon.svg") && readFileSync("app/icon.svg", "utf8").includes("ob:starter-placeholder-icon"))
  problems.push("app/icon.svg is still the starter placeholder: replace it with the lead's mark.");

if (problems.length) {
  console.error("House check failed:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log(`House check passed on ${html.length} HTML files.`);
