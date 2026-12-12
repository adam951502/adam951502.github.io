import { readFile, writeFile } from "node:fs/promises";

const directory = new URL("../portfolio-v1.3.0/", import.meta.url);
const assets = new URL("../assets/", import.meta.url);
const pageUrl = new URL("index.html", directory);
const page = await readFile(pageUrl, "utf8");

async function readJson(path) {
  return JSON.parse(await readFile(new URL(path, assets), "utf8"));
}

const [projects, experience, en, zh] = await Promise.all([
  readJson("data/projects.bundle.json"),
  readJson("data/experience.json"),
  readJson("i18n/en.json"),
  readJson("i18n/zh.json")
]);
const content = JSON.stringify(
  { projects, experience, i18n: { en, zh } },
  (key, value) => key === "$schema" ? undefined : value
).replace(/</g, "\\u003c");

const sources = [
  { marker: "STYLES", tag: "style", content: await readFile(new URL("style.css", directory), "utf8") },
  { marker: "CONTENT", tag: "script", attributes: ' type="application/json" id="portfolio-content"', content },
  { marker: "APP", tag: "script", content: await readFile(new URL("app.js", directory), "utf8") }
];

let built = page;
for (const { marker, tag, attributes = "", content } of sources) {
  const start = `  <!-- BEGIN INLINE ${marker} -->`;
  const end = `  <!-- END INLINE ${marker} -->`;
  const startIndex = built.indexOf(start);
  const endIndex = built.indexOf(end, startIndex + start.length);
  if (startIndex < 0 || endIndex < 0) throw new Error(`Missing inline markers for ${marker}`);

  if (new RegExp(`</${tag}\\b`, "i").test(content)) {
    throw new Error(`${marker} contains an HTML closing tag that cannot be inlined safely`);
  }
  built = `${built.slice(0, startIndex + start.length)}\n  <${tag}${attributes}>\n${content.trimEnd()}\n  </${tag}>\n${built.slice(endIndex)}`;
}

if (process.argv.includes("--check")) {
  if (built !== page) {
    console.error("The v1.3.0 portfolio page is out of date. Run npm run build:content.");
    process.exitCode = 1;
  } else {
    console.log("Portfolio v1.3.0 startup assets and content are current.");
  }
} else {
  await writeFile(pageUrl, built);
}
