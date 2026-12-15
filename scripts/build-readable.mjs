import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const decode = (text) =>
  text
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (_, code) =>
      String.fromCodePoint(
        code[0].toLowerCase() === "x"
          ? parseInt(code.slice(1), 16)
          : Number(code),
      ),
    )
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
const server = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: "custom",
});
try {
  const { slides } = await server.ssrLoadModule("/src/slides/index.tsx");
  const items = slides.map((slide, i) => {
    const markup = renderToStaticMarkup(createElement(slide.Component));
    const text = decode(
      markup
        .replace(/<svg\b[\s\S]*?<\/svg>/g, "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    );
    return { ...slide, number: i + 1, text };
  });
  const article = `<main style="max-width:880px;margin:auto;padding:32px 22px;background:#fbf9f1;color:#20372c;font:17px/1.75 system-ui,sans-serif;min-height:100vh"><h1>Bus Connect — Team De Novo</h1><p>A 13-slide presentation by Krishnapriya V and Bhavesh B Nair.</p><p>Low-cost bus telemetry, crowd estimates, seat-opening predictions, and insights for commuters and private bus owners.</p><nav><a href="./#1">Interactive presentation</a> · <a href="presentation.txt">Download text transcript</a> · <a href="?app=1">Interactive app demo</a></nav><h2>Slides</h2><ol>${items.map((s) => `<li><a href="#slide-${s.number}">${escape(s.title)}</a></li>`).join("")}</ol>${items.map((s) => `<section id="slide-${s.number}"><h2>${s.number}. ${escape(s.title)}</h2><h3>Slide content</h3><p>${escape(s.text)}</p><h3>Speaker notes — ${escape(s.speaker)}</h3><p>${escape(s.notes)}</p></section>`).join("\n")}<footer>Route names, fares, revenue and occupancy numbers are illustrative sample data, not live service information.</footer></main>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Full Bus Connect pitch deck: all 13 slides and speaker notes in readable HTML."><title>Bus Connect — Presentation &amp; Speaker Notes</title><style>body{font:17px/1.75 system-ui,sans-serif;color:#20372c;background:#fbf9f1;margin:0;padding:32px 22px}main{max-width:880px;margin:auto}h1{font-size:2.3rem;line-height:1.2}h2{line-height:1.3}h3{font-size:1rem;margin-bottom:0}a{color:#276951;text-underline-offset:3px}nav{padding:16px 0;border-block:1px solid #dce3d4}section{padding:24px 0;border-bottom:1px solid #dce3d4;scroll-margin-top:20px}footer{font-size:.85rem;margin-top:28px;color:#60745e}@media print{section{break-inside:avoid}nav{display:none}}</style></head><body>${article}</body></html>`;
  const transcript = [
    "BUS CONNECT — TEAM DE NOVO",
    "Presentation by Krishnapriya V and Bhavesh B Nair",
    ...items.map(
      (s) =>
        `\n${s.number}. ${s.title}\n\nSLIDE CONTENT\n${s.text}\n\nSPEAKER NOTES — ${s.speaker}\n${s.notes}`,
    ),
    "\nAll service figures are illustrative sample data.",
  ].join("\n");
  await writeFile("dist/presentation.html", html);
  await writeFile("dist/presentation.txt", transcript + "\n");
  // Give non-JavaScript readers the same substantive content at the original URL.
  // React replaces this fallback when the interactive deck starts.
  const index = await readFile("dist/index.html", "utf8");
  await writeFile(
    "dist/index.html",
    index.replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root">${article}</div>`,
    ),
  );
  console.log(
    `Generated readable HTML, text transcript, and index fallback for ${items.length} slides.`,
  );
} finally {
  await server.close();
}
