import { StrictMode, useEffect, useMemo, useRef, useState } from "react";

declare global {
  interface Window {
    __PSI_CLIMATE_HTML__?: string;
    __PSI_LAZY__?: {
      mounts: Record<string, boolean>;
      events: { id: string; mounted: boolean; t: number }[];
    };
  }
}
import { createRoot } from "react-dom/client";
import { CalculatorSection } from "@/components/calculator-section";
import { CloseSection } from "@/components/close-section";
import { FrameworkSection } from "@/components/framework-section";
import { PhoneInquiryBridge } from "@/components/phone-inquiry-bridge";
import { ProofSection } from "@/components/proof-section";
import { ResearchSection } from "@/components/research-section";
import { cn } from "@/lib/utils";
import { PreviewHero } from "./hero";
import { ClimateStory } from "./story-frame";
import "../../../app/src/styles.css";
import "./preview.css";

type ViewId =
  | "home"
  | "ledger"
  | "climate"
  | "dependencies"
  | "framework"
  | "papers"
  | "phone"
  | "journey"
  | "principles"
  | "close";

type Surface = "vertical" | "panel";
type LazyId = "ledger" | "dependencies" | "framework" | "close";

const VERTICAL_ORDER: LazyId[] = ["ledger", "dependencies", "framework", "close"];

const VIEW_HASH: Record<ViewId, string> = {
  home: "#home",
  ledger: "#ledger",
  climate: "#story",
  dependencies: "#proof",
  framework: "#framework",
  papers: "#papers",
  phone: "#phone-inquiry",
  journey: "#journey",
  principles: "#principles",
  close: "#close",
};

const FOCUS_ID: Record<ViewId, string> = {
  home: "home-title",
  ledger: "ledger-heading",
  climate: "story-title",
  dependencies: "dependencies-heading",
  framework: "framework-heading",
  papers: "papers-heading",
  phone: "phone-inquiry-heading",
  journey: "journey-heading",
  principles: "principles-heading",
  close: "close-heading",
};

const PANEL_VIEWS: ViewId[] = ["climate", "papers", "phone", "journey", "principles"];

function viewFromHash(hash: string): { view: ViewId; scrollId?: string } {
  const id = hash.replace(/^#/, "");
  if (!id || id === "home" || id === "top" || id === "main") return { view: "home" };
  if (id === "ledger") return { view: "ledger" };
  if (id === "story" || id === "climate-change" || id === "climate-injustice") {
    return { view: "climate", scrollId: id === "story" ? undefined : id };
  }
  if (id === "proof" || id === "dependencies" || id.startsWith("evidence-")) {
    return { view: "dependencies", scrollId: id.startsWith("evidence-") ? id : undefined };
  }
  if (id === "framework") return { view: "framework" };
  if (id === "papers") return { view: "papers" };
  if (id === "phone-inquiry" || id === "phone" || id === "smartphone") return { view: "phone" };
  if (id === "journey") return { view: "journey" };
  if (id === "principles" || id === "constitution") return { view: "principles" };
  if (id === "close") return { view: "close" };
  return { view: "home" };
}

function surfaceFor(view: ViewId): Surface {
  return PANEL_VIEWS.includes(view) ? "panel" : "vertical";
}

function lazyThrough(view: ViewId): LazyId[] {
  if (view === "ledger") return ["ledger"];
  if (view === "dependencies") return ["ledger", "dependencies"];
  if (view === "framework") return ["ledger", "dependencies", "framework"];
  if (view === "close") return [...VERTICAL_ORDER];
  return [];
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isSliderTarget(target: EventTarget | null) {
  const el = target instanceof Element ? target : null;
  if (!el) return false;
  return Boolean(el.closest("[role='slider']"));
}

function isEditableTarget(target: EventTarget | null) {
  const el = target instanceof Element ? target : null;
  if (!el) return false;
  return Boolean(el.closest("input, textarea, select, [contenteditable='true']"));
}

function focusedControlExempt() {
  const active = document.activeElement;
  return isSliderTarget(active) || isEditableTarget(active);
}

function recordLazy(id: string, mounted: boolean) {
  const state = (window.__PSI_LAZY__ ??= { mounts: {}, events: [] });
  state.mounts[id] = mounted;
  state.events.push({ id, mounted, t: Date.now() });
}

function PreviewNav({ view }: { view: ViewId }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (surfaceFor(view) === "panel") {
        const panel = document.querySelector<HTMLElement>(`.panel[data-view="${view}"]`);
        setScrolled((panel?.scrollTop ?? 0) > 12);
        return;
      }
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const panel = document.querySelector<HTMLElement>(`.panel[data-view="${view}"]`);
    panel?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      panel?.removeEventListener("scroll", onScroll);
    };
  }, [view]);

  const links: { href: string; label: string; current?: boolean }[] = [
    { href: "#ledger", label: "Ledger", current: view === "ledger" },
    { href: "#proof", label: "Dependencies", current: view === "dependencies" },
    { href: "#framework", label: "Framework", current: view === "framework" },
    { href: "#papers", label: "Papers", current: view === "papers" },
    { href: "#journey", label: "Journey", current: view === "journey" },
    { href: "#phone-inquiry", label: "Phone inquiry", current: view === "phone" },
    { href: "#principles", label: "Principles", current: view === "principles" },
    { href: "#story", label: "Climate Change & Injustice", current: view === "climate" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200",
        scrolled ? "border-border bg-background/92 backdrop-blur-md" : "border-transparent bg-background/70",
      )}
    >
      <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2 sm:min-h-16 sm:gap-4 sm:px-6">
        <a href="#home" className="flex shrink-0 items-center gap-2.5 text-foreground">
          <span className="relative flex size-7 items-center justify-center" aria-hidden>
            <span className="absolute inset-0 rounded-full border border-primary/40" />
            <span className="grid grid-cols-2 gap-0.5">
              <span className="size-1 rounded-full bg-primary" />
              <span className="size-1 rounded-full bg-primary" />
              <span className="size-1 rounded-full bg-primary" />
              <span className="size-1 rounded-full bg-clay" />
            </span>
          </span>
          <span className="font-display text-base tracking-tight sm:text-lg">Protect Four</span>
        </a>
        <nav
          className="flex min-w-0 flex-wrap items-center justify-end gap-x-1 gap-y-0 sm:gap-2"
          aria-label="Sections"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.current ? "page" : undefined}
              className={cn(
                "rounded-md px-1.5 py-2 text-xs transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3 sm:text-sm",
                link.current ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Toolbar({
  backHref,
  backLabel,
}: {
  backHref: string;
  backLabel: string;
}) {
  return (
    <div className="view-toolbar">
      <a className="ghost" href="#home">
        Back / Home
      </a>
      {backHref !== "#home" ? (
        <a className="ghost" href={backHref}>
          {backLabel}
        </a>
      ) : null}
    </div>
  );
}

function HonestDestination({
  headingId,
  kicker,
  title,
  body,
}: {
  headingId: string;
  kicker: string;
  title: string;
  body: string;
}) {
  return (
    <div className="dest-card">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{kicker}</p>
      <h1 id={headingId} tabIndex={-1} className="mt-3 font-display text-3xl outline-none sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-muted-foreground">{body}</p>
    </div>
  );
}

type EndChoice = {
  href: string;
  label: string;
  dir?: "down" | "up" | "right" | "left";
  tone?: "pine" | "clay";
};

const ARROW: Record<NonNullable<EndChoice["dir"]>, string> = {
  down: "↓",
  up: "↑",
  right: "→",
  left: "←",
};

function EndChoices({
  heading,
  choices,
  hint,
}: {
  heading: string;
  choices: EndChoice[];
  hint: string;
}) {
  return (
    <nav className="end-choices" aria-label={heading}>
      <p className="end-choices-kicker">Where to go next</p>
      <p className="end-choices-hint">{hint}</p>
      <div className={choices.length === 1 ? "end-choices-grid is-single" : "end-choices-grid"}>
        {choices.map((choice) => (
          <a
            key={`${choice.href}-${choice.label}`}
            className={cn("end-choice", choice.tone === "clay" ? "end-choice-clay" : "end-choice-pine")}
            href={choice.href}
            data-dir={choice.dir ?? "none"}
          >
            {choice.dir ? (
              <span className="end-choice-arrow" aria-hidden>
                {ARROW[choice.dir]}
              </span>
            ) : null}
            <span className="end-choice-label">{choice.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

function LazySection({
  id,
  force,
  children,
}: {
  id: LazyId;
  force: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(force);

  useEffect(() => {
    if (force) setMounted(true);
  }, [force]);

  useEffect(() => {
    recordLazy(id, mounted);
  }, [id, mounted]);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const onScroll = () => {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight + 80) setMounted(true);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setMounted(true);
      },
      { root: null, rootMargin: "80px 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <section
      ref={ref}
      className="lazy-slot"
      data-lazy-section={id}
      data-mounted={mounted ? "true" : "false"}
    >
      {mounted ? children : <div className="lazy-slot-reserve" aria-hidden="true" />}
    </section>
  );
}

function currentVerticalView(): ViewId {
  const marker = window.innerHeight * 0.38;
  const ids: { view: ViewId; el: HTMLElement | null }[] = [
    { view: "close", el: document.getElementById("close") },
    { view: "framework", el: document.getElementById("framework") },
    { view: "dependencies", el: document.getElementById("proof") },
    { view: "ledger", el: document.getElementById("ledger") },
    { view: "home", el: document.getElementById("top") },
  ];
  for (const item of ids) {
    if (!item.el) continue;
    if (item.el.getBoundingClientRect().top <= marker) return item.view;
  }
  return "home";
}

function App() {
  const initial = viewFromHash(location.hash);
  const [view, setView] = useState<ViewId>(initial.view);
  const [forced, setForced] = useState<LazyId[]>(lazyThrough(initial.view));
  const [climateReady, setClimateReady] = useState(initial.view === "climate");
  const viewRef = useRef<ViewId>(initial.view);
  const goToRef = useRef<(next: ViewId) => void>(() => {});

  const forceMount = (next: ViewId) => {
    const needed = lazyThrough(next);
    if (!needed.length) return;
    setForced((current) => {
      const merged = new Set([...current, ...needed]);
      return VERTICAL_ORDER.filter((id) => merged.has(id));
    });
  };

  const applyHash = (hash: string, moveFocus = true) => {
    const next = viewFromHash(hash);
    viewRef.current = next.view;
    setView(next.view);
    if (next.view === "climate") setClimateReady(true);
    forceMount(next.view);

    const surface = surfaceFor(next.view);
    document.documentElement.classList.toggle("is-panel", surface === "panel");
    document.documentElement.classList.toggle("is-vertical", surface === "vertical");

    const settle = (attempt = 0) => {
      if (surface === "panel") {
        const panel = document.querySelector<HTMLElement>(`.panel[data-view="${next.view}"]`);
        if (next.scrollId) {
          document.getElementById(next.scrollId)?.scrollIntoView({ block: "start" });
        } else if (panel) {
          panel.scrollTop = 0;
        }
      } else if (next.view === "home") {
        window.scrollTo(0, 0);
      } else {
        const target =
          (next.scrollId && document.getElementById(next.scrollId)) ||
          document.getElementById(FOCUS_ID[next.view]) ||
          document.getElementById(next.view === "ledger" ? "ledger" : next.view === "dependencies" ? "proof" : next.view);
        if (!target && attempt < 40) {
          window.requestAnimationFrame(() => settle(attempt + 1));
          return;
        }
        const pin = (pinAttempt = 0) => {
          const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
          const desired = Math.round(headerH + 12);
          if (target) target.style.scrollMarginTop = `${desired}px`;
          target?.scrollIntoView({ block: "start" });
          const top = target?.getBoundingClientRect().top ?? 0;
          if (target && Math.abs(top - desired) > 28 && pinAttempt < 40) {
            window.setTimeout(() => pin(pinAttempt + 1), 40);
            return;
          }
          if (moveFocus) {
            document.getElementById(FOCUS_ID[next.view])?.focus({ preventScroll: true });
          }
        };
        pin();
        return;
      }
      if (moveFocus) {
        document.getElementById(FOCUS_ID[next.view])?.focus({ preventScroll: true });
      }
    };

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => settle());
    });
  };

  const goTo = (next: ViewId) => {
    const hash = VIEW_HASH[next];
    if ((location.hash || "#home") === hash) {
      applyHash(hash);
      return;
    }
    location.hash = hash;
  };
  goToRef.current = goTo;

  useEffect(() => {
    const onHash = () => applyHash(location.hash || "#home", true);
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href === "/journey") {
        event.preventDefault();
        location.hash = "#journey";
      } else if (href === "/smartphone") {
        event.preventDefault();
        location.hash = "#phone-inquiry";
      } else if (href === "/constitution") {
        event.preventDefault();
        location.hash = "#principles";
      } else if (href.startsWith("/#")) {
        event.preventDefault();
        location.hash = href.slice(1);
      } else if (href.startsWith("#")) {
        event.preventDefault();
        if ((location.hash || "#home") === href) applyHash(href, true);
        else location.hash = href;
      }
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    if (!location.hash) history.replaceState(null, "", "#home");
    applyHash(location.hash || "#home", false);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    if (surfaceFor(view) !== "vertical") return;
    const onScroll = () => {
      const next = currentVerticalView();
      if (next !== viewRef.current) {
        viewRef.current = next;
        setView(next);
      }
      const home = document.querySelector<HTMLElement>(".home-landing");
      if (home) {
        const box = home.getBoundingClientRect();
        home.dataset.atEnd = box.bottom <= window.innerHeight + 8 ? "true" : "false";
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [view, forced]);

  useEffect(() => {
    let wheelX = 0;
    let wheelReset = 0;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;
    let pointerOnControl = false;
    const WHEEL_THRESHOLD = 90;
    const TOUCH_THRESHOLD = 72;
    const AXIS_DOMINANCE = 1.2;

    const resetWheel = () => {
      wheelX = 0;
    };

    const openClimate = () => {
      goToRef.current("climate");
      resetWheel();
    };

    const closeClimate = () => {
      goToRef.current("home");
      resetWheel();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        resetWheel();
        return;
      }
      if (pointerOnControl || focusedControlExempt()) {
        resetWheel();
        return;
      }
      const current = viewRef.current;
      const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const x = event.deltaX * factor;
      const y = event.deltaY * factor;
      window.clearTimeout(wheelReset);
      wheelReset = window.setTimeout(resetWheel, 180);

      if (Math.abs(x) <= Math.abs(y) * AXIS_DOMINANCE) {
        resetWheel();
        return;
      }

      if (surfaceFor(current) === "vertical" && x > 0) {
        event.preventDefault();
        wheelX += x;
        if (wheelX >= WHEEL_THRESHOLD) openClimate();
        return;
      }
      if (current === "climate" && x < 0) {
        event.preventDefault();
        wheelX += x;
        if (wheelX <= -WHEEL_THRESHOLD) closeClimate();
        return;
      }
      resetWheel();
    };

    const onPointerDown = (event: PointerEvent) => {
      pointerOnControl = isSliderTarget(event.target);
    };
    const onPointerUp = () => {
      pointerOnControl = false;
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || isSliderTarget(event.target) || focusedControlExempt()) {
        touchTracking = false;
        return;
      }
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchTracking = true;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!touchTracking || pointerOnControl) {
        touchTracking = false;
        return;
      }
      touchTracking = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      if (Math.abs(dx) <= Math.abs(dy) * AXIS_DOMINANCE) return;
      const current = viewRef.current;
      if (surfaceFor(current) === "vertical" && dx <= -TOUCH_THRESHOLD) openClimate();
      else if (current === "climate" && dx >= TOUCH_THRESHOLD) closeClimate();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.clearTimeout(wheelReset);
    };
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".panel").forEach((panel) => {
      const active = surfaceFor(view) === "panel" && panel.dataset.view === view;
      panel.hidden = !active;
      panel.inert = !active;
      panel.setAttribute("aria-hidden", active ? "false" : "true");
    });
    const vertical = document.querySelector<HTMLElement>(".vertical-page");
    if (vertical) {
      const show = surfaceFor(view) === "vertical";
      vertical.hidden = !show;
      vertical.inert = !show;
      vertical.setAttribute("aria-hidden", show ? "false" : "true");
    }
  }, [view, climateReady]);

  const climate = useMemo(() => window.__PSI_CLIMATE_HTML__ ?? "", []);
  const panelMode = surfaceFor(view) === "panel";

  return (
    <div className="shell">
      <a className="skip-preview" href="#main">
        Skip to content
      </a>
      <PreviewNav view={view} />
      <p className="preview-notice">
        Offline preview only. The live homepage is unchanged. Lower sections appear as you
        scroll. Climate Change &amp; Injustice stays a separate choice. This file still
        contains the full preview bundle; lazy loading here defers mounting, not download size.
      </p>
      <main id="main" className="stage">
        <div className="vertical-page" hidden={panelMode}>
          <section className="home-landing" data-view="home">
            <PreviewHero />
            <footer className="home-quiet-footer">
              Protect Four is a seeing-device, not a life-cycle assessor. Science citations are
              public literature; the philosophical architecture is Acharya Prashant’s AP Framework,
              offered here as a lens for study. Quotations remain with their authors. The Protect
              Four proposition is under investigation, not presented as a scientific theorem.
            </footer>
          </section>

          <LazySection id="ledger" force={forced.includes("ledger")}>
            <Toolbar backHref="#home" backLabel="Back / Home" />
            <h2 id="ledger-heading" tabIndex={-1} className="sr-only">
              Household ledger
            </h2>
            <CalculatorSection />
            <EndChoices
              heading="Ledger destinations"
              hint="Keep scrolling for Dependencies, or use a labelled choice."
              choices={[
                { href: "#proof", label: "Dependencies", dir: "down", tone: "pine" },
                { href: "#home", label: "Home", dir: "up", tone: "clay" },
              ]}
            />
          </LazySection>

          <LazySection id="dependencies" force={forced.includes("dependencies")}>
            <Toolbar backHref="#ledger" backLabel="Back to ledger ↑" />
            <h2 id="dependencies-heading" tabIndex={-1} className="sr-only">
              Dependencies
            </h2>
            <ProofSection />
            <EndChoices
              heading="Dependencies destinations"
              hint="Keep scrolling for Framework, or use a labelled choice. Home remains available."
              choices={[
                { href: "#framework", label: "Framework", dir: "down", tone: "pine" },
                { href: "#ledger", label: "Ledger", dir: "up", tone: "clay" },
                { href: "#home", label: "Home", tone: "pine" },
              ]}
            />
          </LazySection>

          <LazySection id="framework" force={forced.includes("framework")}>
            <Toolbar backHref="#proof" backLabel="Back to dependencies ↑" />
            <h2 id="framework-heading" tabIndex={-1} className="sr-only">
              Framework
            </h2>
            <FrameworkSection />
            <EndChoices
              heading="Framework destinations"
              hint="Keep scrolling for the closing reflection, or use a labelled choice."
              choices={[
                { href: "#close", label: "Closing reflection", dir: "down", tone: "pine" },
                { href: "#proof", label: "Dependencies", dir: "up", tone: "clay" },
              ]}
            />
          </LazySection>

          <LazySection id="close" force={forced.includes("close")}>
            <Toolbar backHref="#framework" backLabel="Back to framework ↑" />
            <h2 id="close-heading" tabIndex={-1} className="sr-only">
              Closing reflection
            </h2>
            <div id="close">
              <CloseSection />
            </div>
            <EndChoices
              heading="Closing reflection destinations"
              hint="Scroll up to return through the earlier sections, or use a labelled choice."
              choices={[{ href: "#framework", label: "Framework", dir: "up", tone: "pine" }]}
            />
          </LazySection>
        </div>

        <section className="panel" data-view="climate" hidden={view !== "climate"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          {climateReady ? <ClimateStory html={climate} /> : null}
          <EndChoices
            heading="Climate destinations"
            hint="Press or scroll left to return home."
            choices={[{ href: "#home", label: "Home", dir: "left", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="papers" hidden={view !== "papers"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <h2 id="papers-heading" tabIndex={-1} className="sr-only">
            Papers
          </h2>
          {view === "papers" ? <ResearchSection /> : null}
          <EndChoices
            heading="Papers destinations"
            hint="Press a labelled choice."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="phone" hidden={view !== "phone"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          {view === "phone" ? <PhoneInquiryBridge /> : null}
          <p className="mx-auto max-w-3xl px-4 pb-10 text-sm text-muted-foreground">
            The full phone inquiry already exists in the app at /smartphone. This offline preview
            does not run that route.
          </p>
          <EndChoices
            heading="Phone inquiry destinations"
            hint="Press a labelled choice."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="journey" hidden={view !== "journey"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <HonestDestination
            headingId="journey-heading"
            kicker="Journey"
            title="Journey remains an existing app destination"
            body="The live site keeps Journey at /journey. This offline preview does not reproduce that route."
          />
          <EndChoices
            heading="Journey destinations"
            hint="Press a labelled choice."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="principles" hidden={view !== "principles"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <HonestDestination
            headingId="principles-heading"
            kicker="Principles"
            title="Principles remains an existing app destination"
            body="The live site keeps Principles at /constitution. This offline preview does not reproduce that route."
          />
          <EndChoices
            heading="Principles destinations"
            hint="Press a labelled choice."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>
      </main>
    </div>
  );
}

const climateSource = document.getElementById("climate-source");
window.__PSI_CLIMATE_HTML__ = climateSource?.innerHTML ?? "";
climateSource?.remove();

const mount = document.getElementById("app");
if (mount) {
  createRoot(mount).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void VIEW_HASH;
void prefersReducedMotion;
