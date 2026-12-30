import { StrictMode, useEffect, useMemo, useState } from "react";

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
  if (from === "framework" && to === "dependencies") return "up";
  if (from === "dependencies" && to === "ledger") return "up";
  if (from === "climate") return "left";
  return "down";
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

function App() {
  const initial = viewFromHash(location.hash);
  const [view, setView] = useState<ViewId>(initial.view);
  const [anim, setAnim] = useState<Anim>("none");

  const applyHash = (hash: string, fromPop: boolean, moveFocus = true) => {
    const next = viewFromHash(hash);
    setView((current) => {
      const dir = directionFor(current, next.view);
      setAnim(dir);
      return next.view;
    });
    window.setTimeout(() => {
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
    }, fromPop ? 0 : 300);
  };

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
    applyHash(location.hash || "#home", true, false);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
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
        </section>

        <section className="panel" data-view="ledger" hidden={view !== "ledger"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <h2 id="ledger-heading" tabIndex={-1} className="sr-only">
            Household ledger
          </h2>
          <CalculatorSection />
          <div className="next-step">
            <a href="#proof">
              Dependencies <span aria-hidden>↓</span>
            </a>
            <a className="ghost" href="#home">
              Back / Home
            </a>
          </div>
        </section>

        <section className="panel" data-view="climate" hidden={view !== "climate"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <div className="story-shell" dangerouslySetInnerHTML={{ __html: climate }} />
        </section>

        <section className="panel" data-view="dependencies" hidden={view !== "dependencies"}>
          <Toolbar backHref="#ledger" backLabel="Back to ledger ↑" />
          <h2 id="dependencies-heading" tabIndex={-1} className="sr-only">
            Dependencies
          </h2>
          <ProofSection />
          <div className="next-step">
            <a href="#framework">
              Framework <span aria-hidden>↓</span>
            </a>
            <a className="ghost" href="#ledger">
              Back to ledger ↑
            </a>
            <a className="ghost" href="#home">
              Back / Home
            </a>
          </div>
        </section>

        <section className="panel" data-view="framework" hidden={view !== "framework"}>
          <Toolbar backHref="#proof" backLabel="Back to dependencies ↑" />
          <h2 id="framework-heading" tabIndex={-1} className="sr-only">
            Framework
          </h2>
          <FrameworkSection />
          <div className="next-step">
            <a href="#close">Closing reflection ↓</a>
            <a className="ghost" href="#proof">
              Back to dependencies ↑
            </a>
            <a className="ghost" href="#home">
              Back / Home
            </a>
          </div>
        </section>

        <section className="panel" data-view="papers" hidden={view !== "papers"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <h2 id="papers-heading" tabIndex={-1} className="sr-only">
            Papers
          </h2>
          <ResearchSection />
        </section>

        <section className="panel" data-view="phone" hidden={view !== "phone"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <PhoneInquiryBridge />
          <p className="mx-auto max-w-3xl px-4 pb-10 text-sm text-muted-foreground">
            The full phone inquiry already exists in the app at /smartphone. This offline preview
            does not run that route.
          </p>
        </section>

        <section className="panel" data-view="journey" hidden={view !== "journey"}>
          <Toolbar backHref="#home" backLabel="Back / Home" />
          <HonestDestination
            headingId="journey-heading"
            kicker="Journey"
            title="Journey remains an existing app destination"
            body="The live site keeps Journey at /journey. This offline preview does not reproduce that route."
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
        </section>

        <section className="panel" data-view="close" hidden={view !== "close"}>
          <Toolbar backHref="#framework" backLabel="Back to framework ↑" />
          <h2 id="close-heading" tabIndex={-1} className="sr-only">
            Closing reflection
          </h2>
          <CloseSection />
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
