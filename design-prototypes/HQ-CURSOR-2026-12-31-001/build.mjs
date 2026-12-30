import { createHash } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const dir = dirname(fileURLToPath(import.meta.url));
const repo = resolve(dir, "../..");
const storyPath = resolve(repo, "design-prototypes/HQ-CURSOR-2026-12-30-007/index.html");
const storyHtml = readFileSync(storyPath, "utf8");

function extractStory(html) {
  const start = html.indexOf('    <article class="view story" id="story"');
  if (start < 0) throw new Error("007 story article not found");
  let i = start;
  let depth = 0;
  while (i < html.length) {
    if (html.startsWith("<article", i)) {
      depth += 1;
      i += 8;
      continue;
    }
    if (html.startsWith("</article>", i)) {
      depth -= 1;
      i += 10;
      if (depth === 0) {
        const end = html[i] === "\n" ? i + 1 : i;
        return html.slice(start, end);
      }
      continue;
    }
    i += 1;
  }
  throw new Error("007 story article close not found");
}

function extractStoryCss(html) {
  const start = html.indexOf("<style>");
  const end = html.indexOf("</style>");
  if (start < 0 || end < 0) throw new Error("007 story CSS not found");
  return html.slice(start + 7, end);
}

function prefixStoryCss(css) {
  return css.replace(/(^|})\s*([^@{}][^{]*)\{/g, (match, brace, selectors) => {
    const prefixed = selectors
      .split(",")
      .map((raw) => {
        const sel = raw.trim();
        if (!sel) return sel;
        if (sel === ":root" || sel === "html" || sel === "body") return ".story-shell";
        if (sel.startsWith(".story-shell")) return sel;
        return `.story-shell ${sel}`;
      })
      .join(", ");
    return `${brace} ${prefixed} {`;
  });
}

const storyBlock = extractStory(storyHtml);
const storySha = createHash("sha256").update(storyBlock).digest("hex");
const storyCss = prefixStoryCss(extractStoryCss(storyHtml));

const viteBin = resolve(repo, "app/node_modules/vite/bin/vite.js");
const localModules = resolve(dir, "node_modules");
if (!existsSync(localModules)) {
  symlinkSync(resolve(repo, "app/node_modules"), localModules);
} else if (!lstatSync(localModules).isSymbolicLink() && !existsSync(resolve(localModules, "vite"))) {
  throw new Error("Unexpected local node_modules in preview directory");
}
const built = spawnSync(process.execPath, [viteBin, "build", "--config", resolve(dir, "vite.config.ts")], {
  cwd: dir,
  stdio: "inherit",
  env: {
    ...process.env,
    NODE_PATH: resolve(repo, "app/node_modules"),
  },
});
if (built.status !== 0) process.exit(built.status ?? 1);

const js = readFileSync(resolve(dir, ".build/preview.js"), "utf8");
let css = "";
try {
  css = readFileSync(resolve(dir, ".build/preview.css"), "utf8");
} catch {
  css = "";
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Protect Four — scroll-linked climate story frame preview</title>
  <style>
${css}
${storyCss}
.story-shell article.view.story,
.story-shell .view.story { display: block !important; }
  </style>
</head>
<body>
  <div id="climate-source" hidden>
${storyBlock}  </div>
  <div id="app"></div>
  <script>
${js}
  </script>
</body>
</html>
`;

writeFileSync(resolve(dir, "index.html"), html);
const htmlSha = createHash("sha256").update(html).digest("hex");
const bytes = Buffer.byteLength(html);
mkdirSync(resolve(dir, ".build"), { recursive: true });
writeFileSync(
  resolve(dir, ".build/manifest.json"),
  JSON.stringify(
    {
      storySha256: storySha,
      htmlSha256: htmlSha,
      htmlBytes: bytes,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify({ storySha256: storySha, htmlSha256: htmlSha, htmlBytes: bytes }, null, 2));
if (storySha !== "1ae33ec890c5f8544c151552b2faa6309a67f7966ad0bd45a5c19772acdceac4") {
  console.error("Story block hash mismatch");
  process.exit(1);
}
