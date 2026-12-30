import { useEffect, useRef, useState } from "react";

type StageId = "warming" | "living" | "burden" | "work" | "reef";

const STAGES: { id: StageId; heading: string }[] = [
  { id: "warming", heading: "Why is the Earth getting hotter?" },
  { id: "living", heading: "What does that mean for living things?" },
  { id: "burden", heading: "Is the burden shared equally?" },
  { id: "work", heading: "When heat changes the ability to work" },
  { id: "reef", heading: "Other living beings" },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function climatePanel() {
  return document.querySelector<HTMLElement>('.panel[data-view="climate"]');
}

function canUseStickyFrame(panel: HTMLElement | null) {
  const width = panel && !panel.hidden ? panel.clientWidth : window.innerWidth;
  const height = panel && !panel.hidden ? panel.clientHeight : Math.max(0, window.innerHeight - 96);
  return width >= 320 && height >= 500;
}

function cloneNode(source: Element | null) {
  if (!source) return null;
  const clone = source.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  clone.removeAttribute("id");
  return clone;
}

function fillStage(host: HTMLElement, article: HTMLElement, stage: StageId) {
  host.replaceChildren();
  if (stage === "warming") {
    const flow = cloneNode(article.querySelector("#climate-change .flow"));
    if (flow) host.append(flow);
    return;
  }
  if (stage === "living") {
    const species = cloneNode(article.querySelector("#climate-change .species svg"));
    if (species) host.append(species);
    return;
  }
  if (stage === "burden") {
    const bars = cloneNode(article.querySelector("#climate-injustice .bars"));
    if (bars) host.append(bars);
    return;
  }
  if (stage === "work") {
    const figures = article.querySelectorAll("#climate-injustice figure.scene");
    const work = cloneNode((figures[1] ?? figures[0])?.querySelector("svg") ?? null);
    if (work) host.append(work);
    return;
  }
  const figures = article.querySelectorAll("#climate-injustice figure.scene");
  const reef = cloneNode((figures[2] ?? figures[figures.length - 1])?.querySelector("svg") ?? null);
  if (reef) host.append(reef);
}

function stageFromScroll(panel: HTMLElement, article: HTMLElement): StageId {
  const markers: { id: StageId; el: HTMLElement | null }[] = [
    { id: "warming", el: article.querySelector("#climate-change") },
    { id: "living", el: article.querySelector("#living-title") },
    { id: "burden", el: article.querySelector("#climate-injustice") },
    {
      id: "work",
      el:
        Array.from(article.querySelectorAll("#climate-injustice h3")).find((node) =>
          (node.textContent || "").includes("When heat changes the ability to work"),
        ) ?? null,
    },
    {
      id: "reef",
      el:
        Array.from(article.querySelectorAll("#climate-injustice h3")).find((node) =>
          (node.textContent || "").includes("Other living beings"),
        ) ?? null,
    },
  ];
  if (panel.hidden || panel.clientHeight < 40) return "warming";
  const panelBox = panel.getBoundingClientRect();
  const threshold = panelBox.top + Math.min(220, panel.clientHeight * 0.38);
  let current: StageId = "warming";
  for (const marker of markers) {
    if (!marker.el) continue;
    const box = marker.el.getBoundingClientRect();
    if (box.height === 0 && box.width === 0 && box.top === 0) continue;
    if (box.top <= threshold) current = marker.id;
  }
  return current;
}

export function ClimateStory({ html }: { html: string }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const frameVisualRef = useRef<HTMLDivElement>(null);
  const [plain, setPlain] = useState(false);
  const [stickyOk, setStickyOk] = useState(true);
  const [stage, setStage] = useState<StageId>("warming");
  const [reduceMotion, setReduceMotion] = useState(false);

  const enhanced = !plain && stickyOk;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const panel = climatePanel();
    const syncSize = () => setStickyOk(canUseStickyFrame(climatePanel()));
    syncSize();
    window.addEventListener("resize", syncSize);
    window.addEventListener("hashchange", syncSize);
    const observer = panel
      ? new MutationObserver(syncSize)
      : null;
    observer?.observe(panel, { attributes: true, attributeFilter: ["hidden"] });
    return () => {
      window.removeEventListener("resize", syncSize);
      window.removeEventListener("hashchange", syncSize);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const panel = climatePanel();
    if (!panel) return;

    const liveArticle = () =>
      shellRef.current?.querySelector<HTMLElement>("article.story") ??
      document.querySelector<HTMLElement>('.panel[data-view="climate"] article.story');

    const sync = () => {
      const article = liveArticle();
      if (!article || panel.hidden || panel.clientHeight < 40) return;
      const next = stageFromScroll(panel, article);
      setStage((current) => (current === next ? current : next));
    };
    sync();
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(sync);
    });
    panel.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("hashchange", sync);
    const observer = new MutationObserver(sync);
    observer.observe(panel, { attributes: true, attributeFilter: ["hidden"] });
    return () => {
      window.cancelAnimationFrame(frame);
      panel.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("hashchange", sync);
      observer.disconnect();
    };
  }, [html, enhanced]);

  useEffect(() => {
    const article =
      shellRef.current?.querySelector<HTMLElement>("article.story") ??
      document.querySelector<HTMLElement>('.panel[data-view="climate"] article.story');
    const visual = frameVisualRef.current;
    if (!article || !visual || !enhanced) return;
    if (reduceMotion) {
      visual.style.opacity = "1";
      fillStage(visual, article, stage);
      return;
    }
    visual.style.opacity = "0.18";
    const timer = window.setTimeout(() => {
      fillStage(visual, article, stage);
      visual.style.opacity = "1";
    }, 140);
    return () => window.clearTimeout(timer);
  }, [html, enhanced, stage, reduceMotion]);

  const stageMeta = STAGES.find((item) => item.id === stage) ?? STAGES[0];

  return (
    <div
      className={`story-stage ${enhanced ? "is-enhanced" : "is-plain"}`}
      data-story-stage={stage}
      data-story-mode={enhanced ? "picture" : "plain"}
      data-reduce-motion={reduceMotion || prefersReducedMotion() ? "true" : "false"}
    >
      <div className="story-mode-bar">
        <p className="story-mode-note">
          {enhanced
            ? "Picture window stays in place while the story scrolls."
            : "Ordinary reading keeps the original story layout."}
        </p>
        {stickyOk ? (
          <button
            type="button"
            className="story-mode-toggle"
            onClick={() => setPlain((value) => !value)}
            aria-pressed={plain}
          >
            {plain ? "Show picture window" : "Ordinary reading"}
          </button>
        ) : (
          <p className="story-mode-note">This window is too small for the picture frame, so the original story layout is shown.</p>
        )}
      </div>
      {enhanced ? (
        <aside className="story-frame" aria-hidden="true" data-frame-stage={stage}>
          <p className="story-frame-kicker">Climate Change &amp; Injustice</p>
          <p className="story-frame-heading">{stageMeta.heading}</p>
          <div
            ref={frameVisualRef}
            className={`story-shell story-frame-visual${reduceMotion ? " is-instant" : ""}`}
          />
        </aside>
      ) : null}
      <div ref={shellRef} className="story-shell" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
