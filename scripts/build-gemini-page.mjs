import { readFile, writeFile } from "node:fs/promises";

const directory = new URL("../portfolio-v1.3.0/", import.meta.url);
const pageUrl = new URL("index.html", directory);
const page = await readFile(pageUrl, "utf8");
const sources = [
  { marker: "STYLES", tag: "style", filename: "style.css" },
  { marker: "APP", tag: "script", filename: "app.js" }
];

let built = page;
for (const { marker, tag, filename } of sources) {
  const start = `  <!-- BEGIN INLINE ${marker} -->`;
  const end = `  <!-- END INLINE ${marker} -->`;
  const startIndex = built.indexOf(start);
  const endIndex = built.indexOf(end, startIndex + start.length);
  if (startIndex < 0 || endIndex < 0) throw new Error(`Missing inline markers for ${filename}`);

  const source = (await readFile(new URL(filename, directory), "utf8")).trimEnd();
  if (new RegExp(`</${tag}\\b`, "i").test(source)) {
    throw new Error(`${filename} contains an HTML closing tag that cannot be inlined safely`);
  }
  built = `${built.slice(0, startIndex + start.length)}\n  <${tag}>\n${source}\n  </${tag}>\n${built.slice(endIndex)}`;
}

if (process.argv.includes("--check")) {
  if (built !== page) {
    console.error("The v1.3.0 portfolio page is out of date. Run npm run build:gemini.");
    process.exitCode = 1;
  } else {
    console.log("Portfolio v1.3.0 startup assets are current.");
  }
} else {
  await writeFile(pageUrl, built);
}
