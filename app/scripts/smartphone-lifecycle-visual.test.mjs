import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { describeLifecycleGuide } from "../src/lib/smartphone/lifecycle-presentation.mjs";

const appRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const readApp = (relativePath) => readFileSync(join(appRoot, relativePath), "utf8");

describe("smartphone lifecycle visual presentation", () => {
  it("keeps accepted labels, records, and optional disclosures while adding original illustrations", () => {
    const guide = describeLifecycleGuide();
    const componentSource = readApp("src/components/smartphone-lifecycle.tsx");
    const illustrationSource = readApp("src/components/smartphone-lifecycle-illustrations.tsx");

    assert.deepEqual(
      guide.stages.map((stage) => stage.id),
      [
        "raw-materials",
        "refining-processing",
        "components",
        "assembly",
        "distribution-transport",
        "use-repair",
        "resale-refurbishment-second-life",
        "end-of-life",
      ],
    );
    assert.match(componentSource, /describeLifecycleGuide\(\)/);
    assert.match(componentSource, /guide\.stages\.map/);
    assert.match(componentSource, /collapsedRecordLines/);
    assert.match(componentSource, /<details/);
    assert.match(componentSource, /headingId/);
    assert.match(componentSource, /shared-production/);
    assert.match(componentSource, /possible-later-pathway/);
    assert.match(componentSource, /Possible later pathways/);
    assert.match(componentSource, /aria-labelledby=\{productionHeadingId\}/);
    assert.match(componentSource, /flex-row items-center gap-2/);
    assert.match(componentSource, /w-\[4\.75rem\]/);
    assert.match(componentSource, /DocumentedShareVisual/);
    assert.match(illustrationSource, /title="raw-materials"/);
    assert.match(illustrationSource, /title="refining-processing"/);
    assert.match(illustrationSource, /title="components"/);
    assert.match(illustrationSource, /title="assembly"/);
    assert.match(illustrationSource, /title="distribution-transport"/);
    assert.match(illustrationSource, /title="use-repair"/);
    assert.match(illustrationSource, /title="resale-refurbishment-second-life"/);
    assert.match(illustrationSource, /title="end-of-life"/);
    assert.equal(illustrationSource.includes("http"), false);
    assert.equal(illustrationSource.includes("landfill"), false);
    assert.equal(componentSource.includes("landfill"), false);
    assert.equal(componentSource.includes("25–70"), false);
    assert.equal(componentSource.includes("avoided"), false);
    assert.equal(illustrationSource.includes("avoided"), false);
    assert.match(guide.production.lines[0], /25–70 kg CO₂e\/device/);
    assert.match(guide.stages[7].widerContext.records[0].limit, /must not be labelled “landfill.”/);
  });
});
