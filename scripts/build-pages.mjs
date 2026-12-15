import { copyFile, mkdir, writeFile } from "node:fs/promises";

// Keep branch-based Pages hosting in sync with the production build.
await mkdir("docs", { recursive: true });
for (const file of ["index.html", "presentation.html", "presentation.txt"]) {
  await copyFile(`dist/${file}`, `docs/${file}`);
}
await writeFile("docs/.nojekyll", "");
console.log("GitHub Pages site refreshed in docs/");
