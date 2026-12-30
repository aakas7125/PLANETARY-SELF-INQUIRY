import { StrictMode, useEffect, useMemo, useRef, useState } from "react";

declare global {
  interface Window {
    __PSI_CLIMATE_HTML__?: string;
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

type Anim = "down" | "up" | "right" | "left" | "none";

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

function directionFor(from: ViewId, to: ViewId): Anim {
  if (from === to) return "none";
  if (to === "home") {
    if (from === "climate") return "left";
    return "up";
  }
  if (to === "climate") return "right";
  if (from === "home" && (to === "ledger" || to === "dependencies" || to === "framework")) {
    return "down";
  }
  if (from === "ledger" && to === "dependencies") return "down";
  if (from === "dependencies" && to === "framework") return "down";
  if (from === "framework" && to === "close") return "down";
  if (from === "close" && to === "framework") return "up";
  if (from === "framework" && to === "dependencies") return "up";
  if (from === "dependencies" && to === "ledger") return "up";
  if (from === "climate") return "left";
  return "down";
}

const EDGE_SLACK = 3;
const WHEEL_THRESHOLD = 90;
const TOUCH_THRESHOLD = 72;
const AXIS_DOMINANCE = 1.2;
const NAV_LOCK_MS = 520;

type EdgeDir = "down" | "up" | "right" | "left";

const EDGE_DEST: Record<ViewId, Partial<Record<EdgeDir, ViewId>>> = {
  home: { down: "ledger", right: "climate" },
  ledger: { down: "dependencies", up: "home" },
  climate: { left: "home" },
  dependencies: { down: "framework", up: "ledger" },
  framework: { down: "close", up: "dependencies" },
  papers: {},
  phone: {},
  journey: {},
  principles: {},
  close: { up: "framework" },
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function activePanel(view: ViewId) {
  return document.querySelector<HTMLElement>(`.panel[data-view="${view}"]`);
}

function atTop(panel: HTMLElement) {
  return panel.scrollTop <= EDGE_SLACK;
}

function atBottom(panel: HTMLElement) {
  return panel.scrollTop + panel.clientHeight >= panel.scrollHeight - EDGE_SLACK;
}

function wheelPixels(event: WheelEvent) {
  const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  return { x: event.deltaX * factor, y: event.deltaY * factor };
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

function PreviewNav({ view }: { view: ViewId }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const panel = document.querySelector<HTMLElement>(`.panel[data-view="${view}"]`);
    if (!panel) return;
    const onScroll = () => setScrolled(panel.scrollTop > 12);
    onScroll();
    panel.addEventListener("scroll", onScroll, { passive: true });
    return () => panel.removeEventListener("scroll", onScroll);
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
  dir?: EdgeDir;
  tone?: "pine" | "clay";
};

const ARROW: Record<EdgeDir, string> = {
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

function App() {
  const initial = viewFromHash(location.hash);
  const [view, setView] = useState<ViewId>(initial.view);
  const [anim, setAnim] = useState<Anim>("none");
  const viewRef = useRef<ViewId>(initial.view);
  const animTimer = useRef<number>(0);
  const navLockUntil = useRef(0);
  const goToRef = useRef<(next: ViewId) => void>(() => {});

  const applyHash = (hash: string, animate: boolean, moveFocus = true) => {
    const next = viewFromHash(hash);
    const reduce = prefersReducedMotion();
    const shouldAnimate = animate && !reduce;
    setView((current) => {
      const dir = shouldAnimate ? directionFor(current, next.view) : "none";
      setAnim(dir);
      viewRef.current = next.view;
      return next.view;
    });
    window.clearTimeout(animTimer.current);
    animTimer.current = window.setTimeout(() => {
      const panel = document.querySelector<HTMLElement>(`.panel[data-view="${next.view}"]`);
      if (next.scrollId) {
        document.getElementById(next.scrollId)?.scrollIntoView({ block: "start" });
      } else if (panel) {
        panel.scrollTop = 0;
      }
      if (moveFocus) {
        const focus = document.getElementById(FOCUS_ID[next.view]);
        focus?.focus({ preventScroll: true });
      }
      setAnim("none");
    }, shouldAnimate ? 300 : 0);
  };

  const goTo = (next: ViewId) => {
    const hash = VIEW_HASH[next];
    navLockUntil.current = Date.now() + NAV_LOCK_MS;
    if ((location.hash || "#home") === hash) {
      applyHash(hash, true);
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
      }
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    if (!location.hash) history.replaceState(null, "", "#home");
    applyHash(location.hash || "#home", false, false);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
      window.clearTimeout(animTimer.current);
    };
  }, []);

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  useEffect(() => {
    let wheelX = 0;
    let wheelY = 0;
    let wheelReset = 0;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTop = false;
    let touchStartBottom = false;
    let touchTracking = false;
    let pointerOnControl = false;

    const locked = () => Date.now() < navLockUntil.current;

    const resetWheel = () => {
      wheelX = 0;
      wheelY = 0;
    };

    const tryNavigate = (dir: EdgeDir) => {
      if (locked()) return false;
      const current = viewRef.current;
      const dest = EDGE_DEST[current][dir];
      if (!dest) return false;
      goToRef.current(dest);
      resetWheel();
      return true;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        resetWheel();
        return;
      }
      if (locked() || pointerOnControl || focusedControlExempt()) {
        resetWheel();
        return;
      }
      const current = viewRef.current;
      const panel = activePanel(current);
      if (!panel) return;
      const { x, y } = wheelPixels(event);
      window.clearTimeout(wheelReset);
      wheelReset = window.setTimeout(resetWheel, 180);

      if (Math.abs(x) > Math.abs(y) * AXIS_DOMINANCE) {
        if (x > 0 && EDGE_DEST[current].right) {
          event.preventDefault();
          wheelX += x;
          wheelY = 0;
          if (wheelX >= WHEEL_THRESHOLD) tryNavigate("right");
        } else if (x < 0 && EDGE_DEST[current].left) {
          event.preventDefault();
          wheelX += x;
          wheelY = 0;
          if (wheelX <= -WHEEL_THRESHOLD) tryNavigate("left");
        } else {
          resetWheel();
        }
        return;
      }

      if (y > 0 && atBottom(panel) && EDGE_DEST[current].down) {
        event.preventDefault();
        wheelY += y;
        wheelX = 0;
        if (wheelY >= WHEEL_THRESHOLD) tryNavigate("down");
        return;
      }
      if (y < 0 && atTop(panel) && EDGE_DEST[current].up) {
        event.preventDefault();
        wheelY += y;
        wheelX = 0;
        if (wheelY <= -WHEEL_THRESHOLD) tryNavigate("up");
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
      if (
        event.touches.length !== 1 ||
        isSliderTarget(event.target) ||
        focusedControlExempt()
      ) {
        touchTracking = false;
        return;
      }
      const current = viewRef.current;
      const panel = activePanel(current);
      if (!panel) {
        touchTracking = false;
        return;
      }
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchStartTop = atTop(panel);
      touchStartBottom = atBottom(panel);
      touchTracking = true;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!touchTracking || locked() || pointerOnControl) {
        touchTracking = false;
        return;
      }
      touchTracking = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const current = viewRef.current;
      const panel = activePanel(current);
      if (!panel) return;
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      if (Math.abs(dx) > Math.abs(dy) * AXIS_DOMINANCE) {
        if (dx <= -TOUCH_THRESHOLD && EDGE_DEST[current].right) tryNavigate("right");
        else if (dx >= TOUCH_THRESHOLD && EDGE_DEST[current].left) tryNavigate("left");
        return;
      }
      if (dy <= -TOUCH_THRESHOLD && touchStartBottom && atBottom(panel) && EDGE_DEST[current].down) {
        tryNavigate("down");
        return;
      }
      if (dy >= TOUCH_THRESHOLD && touchStartTop && atTop(panel) && EDGE_DEST[current].up) {
        tryNavigate("up");
      }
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
      const active = panel.dataset.view === view;
      panel.hidden = !active;
      panel.inert = !active;
      panel.setAttribute("aria-hidden", active ? "false" : "true");
      panel.classList.toggle("is-entering", active && anim !== "none");
    });
    const stage = document.querySelector<HTMLElement>(".stage");
    if (stage) stage.dataset.anim = anim;
  }, [view, anim]);

  useEffect(() => {
    const panel = activePanel(view);
    if (!panel) return;
    const sync = () => {
      panel.dataset.atTop = atTop(panel) ? "true" : "false";
      panel.dataset.atBottom = atBottom(panel) ? "true" : "false";
    };
    sync();
    panel.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      panel.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [view]);

  const climate = useMemo(() => window.__PSI_CLIMATE_HTML__ ?? "", []);

  return (
    <div className="shell">
      <a className="skip-preview" href="#main">
        Skip to content
      </a>
      <PreviewNav view={view} />
      <p className="preview-notice">
        Offline preview only. The live homepage is unchanged. Ledger and climate stay closed until you open them.
      </p>
      <main id="main" className="stage" data-anim={anim}>
        <section className="panel" data-view="home" hidden={view !== "home"}>
          <PreviewHero />
          <footer className="border-t border-border px-4 py-8 text-center text-xs text-muted-foreground">
            Protect Four is a seeing-device, not a life-cycle assessor. Science citations are
            public literature; the philosophical architecture is Acharya Prashant’s AP Framework,
            offered here as a lens for study. Quotations remain with their authors. The Protect
            Four proposition is under investigation, not presented as a scientific theorem.
          </footer>
          <EndChoices
            heading="Home destinations"
            hint="Press or scroll in the arrow's direction."
            choices={[
              { href: "#ledger", label: "Household Ledger", dir: "down", tone: "pine" },
              { href: "#story", label: "Climate Change & Injustice", dir: "right", tone: "clay" },
            ]}
          />
        </section>

        <section className="panel" data-view="ledger" hidden={view !== "ledger"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <h2 id="ledger-heading" tabIndex={-1} className="sr-only">
            Household ledger
          </h2>
          <CalculatorSection />
          <EndChoices
            heading="Ledger destinations"
            hint="Press or scroll in the arrow's direction."
            choices={[
              { href: "#proof", label: "Dependencies", dir: "down", tone: "pine" },
              { href: "#home", label: "Home", dir: "up", tone: "clay" },
            ]}
          />
        </section>

        <section className="panel" data-view="climate" hidden={view !== "climate"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <ClimateStory html={climate} />
          <EndChoices
            heading="Climate destinations"
            hint="Press or scroll in the arrow's direction."
            choices={[{ href: "#home", label: "Home", dir: "left", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="dependencies" hidden={view !== "dependencies"}>
          <Toolbar backHref="#ledger" backLabel="Back to ledger ↑" />
          <h2 id="dependencies-heading" tabIndex={-1} className="sr-only">
            Dependencies
          </h2>
          <ProofSection />
          <EndChoices
            heading="Dependencies destinations"
            hint="Press or scroll in the arrow's direction. Home is a labelled choice."
            choices={[
              { href: "#framework", label: "Framework", dir: "down", tone: "pine" },
              { href: "#ledger", label: "Ledger", dir: "up", tone: "clay" },
              { href: "#home", label: "Home", tone: "pine" },
            ]}
          />
        </section>

        <section className="panel" data-view="framework" hidden={view !== "framework"}>
          <Toolbar backHref="#proof" backLabel="Back to dependencies ↑" />
          <h2 id="framework-heading" tabIndex={-1} className="sr-only">
            Framework
          </h2>
          <FrameworkSection />
          <EndChoices
            heading="Framework destinations"
            hint="Press or scroll in the arrow's direction. Home remains available above."
            choices={[
              { href: "#close", label: "Closing reflection", dir: "down", tone: "pine" },
              { href: "#proof", label: "Dependencies", dir: "up", tone: "clay" },
            ]}
          />
        </section>

        <section className="panel" data-view="papers" hidden={view !== "papers"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <h2 id="papers-heading" tabIndex={-1} className="sr-only">
            Papers
          </h2>
          <ResearchSection />
          <EndChoices
            heading="Papers destinations"
            hint="Press a labelled choice. This panel has no directional edge gesture."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="phone" hidden={view !== "phone"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <PhoneInquiryBridge />
          <p className="mx-auto max-w-3xl px-4 pb-10 text-sm text-muted-foreground">
            The full phone inquiry already exists in the app at /smartphone. This offline preview
            does not run that route.
          </p>
          <EndChoices
            heading="Phone inquiry destinations"
            hint="Press a labelled choice. This panel has no directional edge gesture."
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
            hint="Press a labelled choice. This panel has no directional edge gesture."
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
            hint="Press a labelled choice. This panel has no directional edge gesture."
            choices={[{ href: "#home", label: "Home", tone: "pine" }]}
          />
        </section>

        <section className="panel" data-view="close" hidden={view !== "close"}>
          <Toolbar backHref="#framework" backLabel="Back to framework ↑" />
          <h2 id="close-heading" tabIndex={-1} className="sr-only">
            Closing reflection
          </h2>
          <CloseSection />
          <EndChoices
            heading="Closing reflection destinations"
            hint="Press or scroll in the arrow's direction."
            choices={[{ href: "#framework", label: "Framework", dir: "up", tone: "pine" }]}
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
