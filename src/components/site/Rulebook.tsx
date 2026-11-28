import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { CRITERIA, MAX_TOTAL } from "@/lib/criteria";
import { DISQUALIFICATION, RULE_CHAPTERS } from "@/lib/content";
import { Seal } from "./Wordmark";
import { cn } from "@/lib/utils";

type PageDef = { id: string; label: string; num?: string; dark?: boolean };
const PAGES: PageDef[] = [
  { id: "cover", label: "Cover" },
  ...RULE_CHAPTERS.map((c) => ({ id: c.id, label: c.title, num: c.num })),
  { id: "evaluation", label: "Evaluation criteria" },
  { id: "disqualification", label: "Disqualification", dark: true },
  { id: "closing", label: "Ready to build?" },
];

function PageBody({ id, compact = false }: { id: string; compact?: boolean }) {
  const Heading = "h2" as const;
  if (id === "cover")
    return (
      <div className="flex h-full flex-col justify-between">
        <p className="eyebrow text-primary">Appathon / The Rulebook</p>
        <div>
          <h1 className="font-display display-lg">Play fair. <em className="text-primary">Build honestly.</em></h1>
          <p className="mt-5 max-w-md text-muted-foreground">Read these before you register. By submitting, you agree to every rule on this page. Organisers’ decisions on eligibility and disqualification are final.</p>
        </div>
        <Seal className="size-20 self-end" />
      </div>
    );
  const ch = RULE_CHAPTERS.find((c) => c.id === id);
  if (ch)
    return (
      <div>
        <p className="eyebrow text-primary">Chapter {ch.num}</p>
        <Heading className="mt-2 font-display text-4xl">{ch.title}</Heading>
        <ol className={cn("mt-6 space-y-3", compact ? "text-[0.95rem]" : "text-[0.9rem] leading-relaxed")}>
          {ch.items.map((it, i) => (
            <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-1">
              <span className="font-mono text-xs leading-6 text-primary">{ch.num}.{i + 1}</span>
              <span>{it}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  if (id === "evaluation")
    return (
      <div>
        <p className="eyebrow text-primary">Evaluation criteria</p>
        <Heading className="mt-2 font-display text-4xl">How you are scored.</Heading>
        <p className="mt-3 text-sm text-muted-foreground">Every project is scored out of 100 across seven criteria by at least two judges. Shortlisted teams present live in the final round.</p>
        <ol className="mt-5 space-y-2.5">
          {CRITERIA.map((c, i) => (
            <li key={c.key}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium"><span className="font-mono text-xs text-primary">{i + 1}.</span> {c.title}</span>
                <span className="shrink-0 font-mono text-xs">{c.max} marks</span>
              </div>
              <div aria-hidden className="mt-1 h-1.5 rounded-full bg-lavender-deep"><div className="h-full rounded-full bg-primary" style={{ width: `${(c.max / 25) * 100}%` }} /></div>
              <p className="mt-1 text-xs text-muted-foreground">{c.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 border-t border-border pt-3 text-right font-display text-2xl">Total: {MAX_TOTAL} marks.</p>
      </div>
    );
  if (id === "disqualification")
    return (
      <div>
        <p className="eyebrow text-purple-soft">Separate section</p>
        <Heading className="mt-2 font-display text-4xl">Disqualification</Heading>
        <ol className="mt-5 space-y-2.5 text-[0.9rem]">
          {DISQUALIFICATION.map((d, i) => (
            <li key={i} className="grid grid-cols-[1.5rem_1fr] gap-1"><span className="font-mono text-xs leading-6 text-purple-soft">{i + 1}</span><span>{d}</span></li>
          ))}
        </ol>
        <p className="mt-5 border-t border-ink-foreground/15 pt-4 text-sm text-ink-foreground/80">Disqualified teams forfeit prizes and certificates. The organisers may publish the reason in general terms; individual scores are not published.</p>
      </div>
    );
  return (
    <div className="flex h-full flex-col items-start justify-center">
      <p className="eyebrow text-primary">The end — and the start</p>
      <Heading className="mt-3 font-display display-lg">Ready to build?</Heading>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
        <Link to="/register" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90">Register for Appathon</Link>
        <a href="/#social-impact" className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/15 px-6 font-medium hover:border-primary">Explore Social Impact</a>
      </div>
      <Seal className="mt-10 size-16" />
    </div>
  );
}

function ChapterNav({ current, onGo }: { current: number; onGo: (i: number) => void }) {
  return (
    <nav aria-label="Rulebook chapters">
      <ol className="flex flex-wrap gap-2">
        {PAGES.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={() => onGo(i)} aria-current={current === i ? "step" : undefined}
              className={cn("rounded-full border px-3 py-1.5 text-xs transition", current === i ? "border-primary bg-primary text-primary-foreground" : "border-lavender-deep bg-card hover:border-primary")}>
              {p.num ? `${p.num} · ` : ""}{p.label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Mobile, tablet and reduced-motion presentation. */
function StackedBook() {
  const go = (i: number) => document.getElementById(`rb-${PAGES[i]!.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <div className="rulebook-stack mx-auto max-w-2xl px-4 py-10 sm:px-8">
      <ChapterNav current={-1} onGo={go} />
      <div className="mt-8 space-y-6">
        {PAGES.map((p) => (
          <section key={p.id} id={`rb-${p.id}`} aria-labelledby={undefined} className={cn("scroll-mt-24 rounded-sm p-6 shadow-[var(--shadow-page)] sm:p-10", p.dark ? "bg-ink text-ink-foreground" : "paper-grain", p.id === "cover" && "min-h-[26rem]")}>
            <PageBody id={p.id} compact />
          </section>
        ))}
      </div>
    </div>
  );
}

const STEP_VH = 65;

/** Desktop: pages turn as the visitor scrolls. */
function TurningBook() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const n = PAGES.length;

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      const el = wrap.current;
      if (!el) return;
      const step = (window.innerHeight * STEP_VH) / 100;
      const start = el.getBoundingClientRect().top + window.scrollY - 64;
      setP(Math.max(0, Math.min(n - 1, (window.scrollY - start) / step)));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [n]);

  const go = useCallback((i: number) => {
    const el = wrap.current;
    if (!el) return;
    const step = (window.innerHeight * STEP_VH) / 100;
    const start = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: start + i * step + 2, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const i = PAGES.findIndex((pg) => pg.id === id);
    if (i > 0 && getComputedStyle(wrap.current!.parentElement!).display !== "none") setTimeout(() => go(i), 50);
  }, [go]);

  const current = Math.min(n - 1, Math.round(p));

  return (
    <div className="rulebook-book">
      <div ref={wrap} style={{ height: `calc(${(n - 1) * STEP_VH}vh + 100vh - 4rem)` }}>
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center gap-5 px-8 py-6">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
            <ChapterNav current={current} onGo={go} />
            <p className="shrink-0 eyebrow text-muted-foreground" aria-live="polite">Page {current + 1} / {n}</p>
          </div>
          <div className="relative mx-auto aspect-[1.5/1] max-h-[calc(100vh-12rem)] w-full max-w-6xl [perspective:2400px]">
            {/* left inside cover */}
            <div aria-hidden className="absolute inset-y-0 left-0 w-1/2 rounded-l-md bg-lavender-deep shadow-[var(--shadow-page)]">
              <div className="flex h-full items-center justify-center"><p className="font-hand text-3xl text-primary/70">scroll to turn the page →</p></div>
            </div>
            {/* last page, static */}
            <article className="paper-grain absolute inset-y-0 right-0 w-1/2 overflow-y-auto rounded-r-md p-10 shadow-[var(--shadow-page)]" aria-label={PAGES[n - 1]!.label}>
              <PageBody id={PAGES[n - 1]!.id} />
            </article>
            {PAGES.slice(0, -1).map((pg, i) => {
              const t = Math.max(0, Math.min(1, p - i));
              const turned = t > 0.5;
              return (
                <div key={pg.id} className="leaf absolute inset-y-0 left-1/2 w-1/2" style={{ transform: `rotateY(${-180 * t}deg)`, zIndex: turned ? i + 1 : n - i }}>
                  <article aria-label={pg.label} aria-hidden={turned || undefined} className={cn("leaf-face absolute inset-0 overflow-y-auto rounded-r-md p-10", pg.dark ? "bg-ink text-ink-foreground" : "paper-grain")} style={{ boxShadow: `var(--shadow-page), inset 18px 0 24px -18px oklch(0.2 0.03 290 / ${0.25 + t * 0.2})` }}>
                    <PageBody id={pg.id} />
                  </article>
                  <div aria-hidden className="leaf-face leaf-back absolute inset-0 flex flex-col justify-between rounded-l-md bg-paper p-10" style={{ boxShadow: "inset -18px 0 24px -18px oklch(0.2 0.03 290 / 0.3)" }}>
                    <p className="eyebrow text-muted-foreground">Appathon · Rulebook</p>
                    <p className="font-display text-[9rem] leading-none italic text-lavender-deep">{pg.num ?? "A"}</p>
                    <p className="font-hand text-2xl text-primary/70">{pg.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Rulebook() {
  return (
    <div className="bg-lavender">
      <TurningBook />
      <StackedBook />
    </div>
  );
}
