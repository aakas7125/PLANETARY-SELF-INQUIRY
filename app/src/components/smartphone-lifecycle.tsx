import { describeLifecycleGuide } from "@/lib/smartphone/lifecycle-presentation.mjs";
import {
  DocumentedShareVisual,
  StageIllustration,
} from "@/components/smartphone-lifecycle-illustrations";

const summaryClass =
  "cursor-pointer rounded-md text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const RECORD_LINE = /kg CO₂e|kWh\/year|Status:/;
const PRODUCTION_STAGE_IDS = new Set([
  "raw-materials",
  "refining-processing",
  "components",
  "assembly",
]);

type GuideStage = ReturnType<typeof describeLifecycleGuide>["stages"][number];

/**
 * Existing complete sentences that already carry a quantity or status.
 * This only chooses where those sentences sit while a stage is collapsed.
 */
function collapsedRecordLines(stage: GuideStage) {
  return [stage.generally, ...stage.sourceLines].filter((line) => RECORD_LINE.test(line));
}

function StagePanel({ stage }: { stage: GuideStage }) {
  return (
    <div id={`lifecycle-panel-${stage.id}`} className="space-y-3 px-3 pb-4">
      <div>
        <h4 className="text-sm font-medium text-foreground">{stage.generallyHeading}</h4>
        <p className="mt-1 break-words text-sm leading-relaxed text-foreground">{stage.generally}</p>
      </div>
      <div className="rounded-xl bg-muted px-3 py-3">
        <h4 className="text-sm font-medium text-foreground">{stage.thisPhoneHeading}</h4>
        <div className="mt-1 space-y-2">
          {stage.thisPhoneLines.map((line) => (
            <p key={line} className="break-words text-sm leading-relaxed text-foreground">
              {line}
            </p>
          ))}
        </div>
      </div>
      {stage.widerContext ? (
        <section
          aria-labelledby={`lifecycle-${stage.widerContext.id}-heading`}
          className="min-w-0 rounded-xl bg-muted px-3 py-3"
        >
          <h4
            id={`lifecycle-${stage.widerContext.id}-heading`}
            className="text-sm font-medium text-foreground"
          >
            {stage.widerContext.heading}
          </h4>
          <div className="mt-3 space-y-4">
            {stage.widerContext.records.map((record) => (
              <article key={record.id} aria-labelledby={`lifecycle-${record.id}-label`} className="min-w-0">
                <h5 id={`lifecycle-${record.id}-label`} className="text-sm font-medium text-foreground">
                  {record.label}
                </h5>
                <p className="mt-1 break-words text-sm leading-relaxed text-foreground">{record.scopeLabel}</p>
                <p className="mt-2 break-words text-sm leading-relaxed text-foreground">{record.fact}</p>
                {record.id === "global-e-waste" ? (
                  <DocumentedShareVisual fact={record.fact} labelledBy={`lifecycle-${record.id}-label`} />
                ) : null}
                <p className="mt-2 break-words text-sm leading-relaxed text-foreground">{record.limit}</p>
                <a
                  href={record.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${record.linkLabel}. ${record.label}`}
                  className="mt-2 inline-block max-w-full break-words text-sm font-medium text-foreground underline outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {record.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <div>
        <h4 className="text-sm font-medium text-foreground">{stage.sourcesHeading}</h4>
        <div className="mt-1 space-y-2">
          {stage.sourceLines.map((line) => (
            <p key={line} className="break-words text-sm leading-relaxed text-foreground">
              {line}
            </p>
          ))}
        </div>
      </div>
      {stage.explore ? (
        <div>
          <h4 className="text-sm font-medium text-foreground">{stage.explore.heading}</h4>
          <p className="mt-1 break-words text-sm leading-relaxed text-foreground">{stage.explore.note}</p>
          <ul className="mt-2 space-y-2">
            {stage.explore.links.map((link) => (
              <li key={link.href} className="min-w-0">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words text-sm font-medium text-foreground underline outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                >
                  {link.label}
                </a>
                <p className="mt-1 break-words text-sm leading-relaxed text-foreground">{link.provenance}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function StageCard({
  stage,
  index,
  compact,
}: {
  stage: GuideStage;
  index: number;
  compact: boolean;
}) {
  const preview = collapsedRecordLines(stage);
  return (
    <details className="group h-full min-w-0 rounded-2xl bg-paper shadow-[0_0_0_1px_rgba(22,20,16,0.08)] open:shadow-[0_0_0_2px_rgba(45,74,60,0.55)]">
      <summary
        className={`${summaryClass} flex scroll-mt-32 list-none flex-col gap-2 p-3 [&::-webkit-details-marker]:hidden`}
      >
        <span
          className={
            compact
              ? "flex min-w-0 flex-row items-center gap-2 min-[390px]:flex-col min-[390px]:items-stretch"
              : "flex min-w-0 flex-row items-center gap-2 min-[390px]:items-start min-[390px]:gap-3"
          }
        >
          <span
            className={
              compact
                ? "block w-[4.75rem] shrink-0 overflow-hidden rounded-xl min-[390px]:w-full"
                : "block w-[4.75rem] shrink-0 overflow-hidden rounded-xl min-[390px]:w-36 min-[390px]:shrink-0"
            }
          >
            <StageIllustration id={stage.id} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="flex min-w-0 items-start justify-between gap-2">
              <span className="font-display text-sm text-pine tabular-nums" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="shrink-0 whitespace-nowrap text-xs font-medium text-pine group-open:hidden">Show stage</span>
              <span className="hidden shrink-0 whitespace-nowrap text-xs font-medium text-pine group-open:inline">Hide stage</span>
            </span>
            <span className="block break-words text-base text-foreground">{stage.label}</span>
          </span>
        </span>
        {preview.length > 0 ? (
          <span className="space-y-2 group-open:hidden">
            {preview.map((line) => (
              <span key={line} className="block break-words text-sm leading-relaxed text-foreground">
                {line}
              </span>
            ))}
          </span>
        ) : null}
      </summary>
      <StagePanel stage={stage} />
    </details>
  );
}

export function SmartphoneLifecycleGuide({ headingId }: { headingId?: string } = {}) {
  const guide = describeLifecycleGuide();
  const productionHeadingId = "lifecycle-production-heading";

  return (
    <section aria-label={guide.sectionLabel} className="mt-8 min-w-0 scroll-mt-32">
      <h2
        id={headingId}
        tabIndex={headingId ? -1 : undefined}
        className={
          headingId
            ? "scroll-mt-32 break-words rounded-md font-display text-2xl text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:text-3xl"
            : "break-words font-display text-2xl text-foreground sm:text-3xl"
        }
      >
        {guide.summary}
      </h2>
      <p className="mt-3 break-words text-sm leading-relaxed text-foreground">{guide.roleNote}</p>
      <p className="mt-3 break-words text-sm leading-relaxed text-foreground">{guide.inquiryBoundary}</p>

      <article
        aria-label={guide.production.heading}
        className="mt-5 min-w-0 rounded-2xl bg-paper p-4 shadow-[0_0_0_1px_rgba(22,20,16,0.08)]"
      >
        <h3 id={productionHeadingId} className="break-words font-display text-xl text-foreground">
          {guide.production.heading}
        </h3>
        <p className="mt-3 break-words rounded-xl bg-accent px-3 py-3 text-sm leading-relaxed text-foreground">
          {guide.banner}
        </p>
        <p className="mt-4 break-words font-display text-2xl leading-tight text-foreground sm:text-3xl">
          {guide.production.lines[0]}
        </p>
        <div className="mt-3 space-y-2">
          {guide.production.lines.slice(1).map((line) => (
            <p key={line} className="break-words text-sm leading-relaxed text-foreground">
              {line}
            </p>
          ))}
        </div>
        <details className="mt-4 min-w-0">
          <summary className={summaryClass}>{guide.production.disclosureSummary}</summary>
          <div className="mt-2 space-y-2">
            {guide.production.disclosureLines.map((line) => (
              <p key={line} className="break-words text-sm leading-relaxed text-foreground">
                {line}
              </p>
            ))}
          </div>
        </details>
      </article>

      <div
        aria-label="Lifecycle stages"
        aria-describedby={productionHeadingId}
        className="mt-3 min-w-0 space-y-3"
      >
        <section
          aria-labelledby={productionHeadingId}
          data-lifecycle-group="shared-production"
          className="min-w-0 rounded-2xl bg-accent/45 p-2 shadow-[inset_0_0_0_1px_rgba(45,74,60,0.18)]"
        >
          <p className="break-words px-1 pb-2 font-display text-lg text-foreground">{guide.production.heading}</p>
          <ol className="grid list-none grid-cols-1 gap-2 p-0 min-[390px]:grid-cols-2">
            {guide.stages.map((stage, index) => {
              if (!PRODUCTION_STAGE_IDS.has(stage.id)) return null;
              return (
                <li
                  key={stage.id}
                  className="min-w-0 min-[390px]:[&:has(details[open])]:col-span-2"
                  data-lifecycle-group="shared-production"
                >
                  <StageCard stage={stage} index={index} compact />
                </li>
              );
            })}
          </ol>
        </section>

        <ol className="grid list-none grid-cols-1 gap-3 p-0" start={5}>
          {guide.stages.map((stage, index) => {
            if (stage.id !== "distribution-transport") return null;
            return (
              <li key={stage.id} className="min-w-0" data-lifecycle-group="distribution">
                <StageCard stage={stage} index={index} compact={false} />
              </li>
            );
          })}
        </ol>

        <section
          data-lifecycle-group="possible-later-pathway"
          className="min-w-0 rounded-2xl border border-dashed border-pine/35 p-2"
        >
          <p className="break-words px-1 pb-2 font-display text-lg text-foreground">Possible later pathways</p>
          <ol className="grid list-none grid-cols-1 gap-2 p-0" start={6}>
            {guide.stages.map((stage, index) => {
              if (index < 5) return null;
              return (
                <li
                  key={stage.id}
                  className="min-w-0 rounded-2xl border border-dashed border-pine/35 p-1.5"
                  data-lifecycle-group="possible-later-pathway"
                >
                  <StageCard stage={stage} index={index} compact={false} />
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </section>
  );
}
