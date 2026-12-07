"use client";

// MasterBorn block and footer, kit v2.1. The last element of every concept page (ADR 0008).
// The block is the pitch, the contact, three client quotes and the awards. The footer is the
// legal line at the bottom: fixed text, only the company name changes. Slots: `pitch` and `contact`.

import { Manrope } from "next/font/google";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import "./mbf.css";

const manrope = Manrope({ subsets: ["latin"], weight: "600", variable: "--mbf-manrope", display: "swap" });

export const MB_KIT_VERSION = "2.1";

type Contact = { name: string; label: string; photo: string };

const BEN: Contact = { name: "Ben", label: "Your contact at MasterBorn", photo: "/masterborn/ben.jpg" };

const QUOTES: { tab: string; quote: ReactNode; name: string; role: string; avatars: [string, string] }[] = [
  {
    tab: "Payments AI",
    quote: (
      <>
        Working with the MasterBorn team has been an <em>exceptional</em> experience.
      </>
    ),
    name: "Tyler McLaughlin",
    role: "President at Payments AI",
    avatars: ["/masterborn/proof/avatar-tyler.png", "/masterborn/proof/avatar-payments-ai.svg"],
  },
  {
    tab: "RecruitMe",
    quote: (
      <>
        You brought our vision to life <em>beyond</em> what we originally thought possible.
      </>
    ),
    name: "Eric Bell",
    role: "RecruitMe Founder & CEO",
    avatars: ["/masterborn/proof/avatar-eric.jpg", "/masterborn/proof/avatar-recruitme.webp"],
  },
  {
    tab: "Tentacle",
    quote: (
      <>
        MasterBorn accelerated our product launch by <em>12 months</em>, thanks to the clarity and efficiency of
        their process.
      </>
    ),
    name: "Matt Combs",
    role: "Tentacle Founder & CEO",
    avatars: ["/masterborn/proof/avatar-matt.webp", "/masterborn/proof/avatar-tentacle.webp"],
  },
];

export type MasterBornProps = {
  /** The lead's name, as it appears in the footer line. */
  company: string;
  /** Slot: why this page exists, tied to the job offer or to what the page proves. One or two sentences.
   * For a lead hiring for the product, end on the product itself (we build it), not on the rest of their site. */
  pitch: string;
  /** Slot: the named MasterBorn contact. Defaults to Ben. */
  contact?: Contact;
  /** Headline, two lines; the second carries the brand gradient. */
  title?: [string, string];
  /** Match the page: a light or dark footer. */
  theme?: "light" | "dark";
  /** The footer colour the page fades into. Defaults to the kit's colour for the theme. */
  fade?: string;
  /** Share of the last section the footer covers, 0 to 0.95. */
  cover?: number;
};

export function MasterBorn({
  company,
  pitch,
  contact = BEN,
  title = ["This is one page.", "Imagine the whole product."],
  theme = "light",
  fade,
  cover = 0.6,
}: MasterBornProps) {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const quotesRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [js, setJs] = useState({ auto: false, rise: false });
  const [inview, setInview] = useState(false);
  const [risen, setRisen] = useState(false);

  // The veil: measure the last section above and cover `cover` of it, kept to one screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const skip = /^(SCRIPT|STYLE|LINK|META|TEMPLATE|NOSCRIPT)$/;
    const shown = (n: Element) => !skip.test(n.tagName) && n.getClientRects().length > 0;
    let last = el.previousElementSibling;
    while (last && !shown(last)) last = last.previousElementSibling;
    if (last && last.tagName !== "SECTION") {
      const top = [...last.querySelectorAll("section")].filter((s) => {
        const up = s.parentElement?.closest("section");
        return shown(s) && !(up && last!.contains(up));
      });
      if (top.length) last = top[top.length - 1];
    }
    if (!last) return;
    const target = last;
    const share = Math.min(Math.max(cover, 0), 0.95);
    const fit = () => {
      const lead = parseFloat(getComputedStyle(el).getPropertyValue("--mbf-lead")) || 54;
      const max = Math.max(96, Math.min(400, innerHeight - lead - 160));
      const want = target.getBoundingClientRect().height * share;
      const px = share > 0 ? Math.round(Math.min(max, Math.max(96, want))) : 0;
      el.style.setProperty("--mbf-overlap", `${px}px`);
      el.classList.add("mbf-fit");
      const pull = share > 0 ? Math.round(Math.max(px, Math.min(want, el.getBoundingClientRect().height))) : 0;
      el.style.setProperty("--mbf-pull", `${pull}px`);
    };
    fit();
    addEventListener("resize", fit);
    const ro = new ResizeObserver(fit);
    ro.observe(target);
    return () => {
      removeEventListener("resize", fit);
      ro.disconnect();
    };
  }, [cover]);

  // Quote rotation and the content rise, both off with reduced motion.
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setJs({ auto: true, rise: true });
    const q = new IntersectionObserver(([e]) => setInview(e.isIntersecting), { threshold: 0.5 });
    if (quotesRef.current) q.observe(quotesRef.current);
    const r = new IntersectionObserver(
      ([e], o) => {
        if (!e.isIntersecting) return;
        setRisen(true);
        o.disconnect();
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    if (wrap.current) r.observe(wrap.current);
    return () => {
      q.disconnect();
      r.disconnect();
    };
  }, []);

  const pick = (i: number) => {
    setJs((s) => ({ ...s, auto: false }));
    setActive(i);
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + QUOTES.length) % QUOTES.length;
    pick(next);
    tabRefs.current[next]?.focus();
  };

  const style = fade ? ({ "--mbf-fade": fade } as CSSProperties) : undefined;
  const cls = ["mbf", manrope.variable, js.rise && "mbf-js", risen && "mbf-in"].filter(Boolean).join(" ");

  return (
    <section ref={root} className={cls} data-theme={theme} style={style} aria-label="Book a call with MasterBorn">
      <div className="mbf-wrap" id="book" ref={wrap}>
        <div className="mbf-top">
          <div className="mbf-pitch">
            <img className="mbf-logo mbf-logo-d" src="/masterborn/logo-dark.svg" alt="MasterBorn" width={77} height={32} />
            <img className="mbf-logo mbf-logo-l" src="/masterborn/logo.svg" alt="MasterBorn" width={77} height={32} />
            <div>
              <h2 className="mbf-title">
                {title[0]}
                <br /> <em>{title[1]}</em>
              </h2>
              <p className="mbf-sub">{pitch}</p>
            </div>
          </div>
          <div className="mbf-ben">
            <div className="mbf-who">
              <span className="mbf-photo">
                <span className="ph" />
                <img src={contact.photo} alt={contact.name} width={64} height={64} />
              </span>
              <span className="mbf-by">
                <b>{contact.name}</b>
                <span>{contact.label}</span>
              </span>
            </div>
            <div className="mbf-acts">
              <a className="mbf-btn" href="https://masterborn.com/contact" target="_blank" rel="noopener noreferrer">
                <span>Book a call</span>
              </a>
              <a className="mbf-btn2" href="https://masterborn.com/" target="_blank" rel="noopener noreferrer">
                <span>About MasterBorn</span>
              </a>
            </div>
            <p className="mbf-note">30 minutes, at a time that suits you</p>
          </div>
        </div>

        <div className="mbf-proof">
          <div
            ref={quotesRef}
            className={["mbf-quotes", js.auto && "auto", inview && "inview"].filter(Boolean).join(" ")}
            onAnimationEnd={(e) => {
              if (!js.auto || !(e.target as Element).classList.contains("mbf-qbar")) return;
              setActive((a) => (a + 1) % QUOTES.length);
            }}
          >
            <img className="mbf-qm" src="/masterborn/proof/quote.svg" alt="" width={23} height={21} />
            <div className="mbf-slides">
              {QUOTES.map((q, i) => (
                <figure
                  key={q.tab}
                  className={`mbf-quote${i === active ? " on" : ""}`}
                  id={`mbf-q${i + 1}`}
                  role="tabpanel"
                  aria-labelledby={`mbf-t${i + 1}`}
                >
                  <blockquote>{q.quote}</blockquote>
                  <figcaption>
                    <span className="mbf-av">
                      <img src={q.avatars[0]} alt="" width={36} height={36} loading="lazy" />
                      <img src={q.avatars[1]} alt="" width={36} height={36} loading="lazy" />
                    </span>
                    <span className="mbf-by">
                      <b>{q.name}</b>
                      <span>{q.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mbf-qnav" role="tablist" aria-label="Client quotes">
              {QUOTES.map((q, i) => (
                <button
                  key={q.tab}
                  ref={(b) => {
                    tabRefs.current[i] = b;
                  }}
                  className="mbf-qtab"
                  type="button"
                  role="tab"
                  id={`mbf-t${i + 1}`}
                  aria-controls={`mbf-q${i + 1}`}
                  aria-selected={i === active}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  {q.tab}
                  <i className="mbf-qbar" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
          <ul className="mbf-awards" aria-label="Awards and ratings">
            <li className="mbf-aw mbf-aw-google">
              <p className="mbf-score">
                <b>5</b>
                <span>/5</span>
              </p>
              <span className="mbf-mark" role="img" aria-label="Google Reviews" />
            </li>
            <li className="mbf-aw mbf-aw-clutch">
              <p className="mbf-score">
                <b>5</b>
                <span>/5</span>
              </p>
              <span className="mbf-mark" role="img" aria-label="Clutch" />
            </li>
            <li className="mbf-aw mbf-aw-forbes">
              <span className="mbf-gem" />
              <span className="mbf-mark" role="img" aria-label="Forbes" />
              <p className="mbf-aw-note">Diamond Awards</p>
            </li>
            <li className="mbf-aw mbf-aw-inc">
              <span className="mbf-mark" role="img" aria-label="Inc. 5000" />
            </li>
          </ul>
        </div>

        <p className="mbf-legal" data-mb-footer="">
          Concept prepared for {company} by MasterBorn. Names and logos belong to their owners; product data is
          illustrative.
        </p>
      </div>
    </section>
  );
}
