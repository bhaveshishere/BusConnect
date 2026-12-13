import { copyFile, mkdir, writeFile } from "node:fs/promises";

// Keep branch-based Pages hosting in sync with the production build.
await mkdir("docs", { recursive: true });
await copyFile("dist/index.html", "docs/index.html");
await writeFile("docs/.nojekyll", "");
console.log("GitHub Pages site refreshed in docs/");
