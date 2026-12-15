# Bus Connect — Presentation & App Demo

The main URL opens the original 13-slide pitch deck by **Krishnapriya V** and **Bhavesh B Nair**. The app demo is preserved separately at **`?app=1`**.

## Presentation links and automated readers

After deploying this build:

- **Interactive slides:** `https://bhaveshishere.github.io/BusConnect/#1`
- **Readable presentation + speaker notes (no JavaScript required):** `https://bhaveshishere.github.io/BusConnect/presentation.html`
- **Plain-text transcript:** `https://bhaveshishere.github.io/BusConnect/presentation.txt`
- **App demo:** `https://bhaveshishere.github.io/BusConnect/?app=1`

The build generates readable HTML and text directly from the slide components and speaker notes, and embeds that content into the main HTML as a fallback. It does not require a crawler to execute React. The hash (`#1`) selects a slide in the browser; URL fragments are not sent to GitHub Pages. A third-party reader's fetch error does not by itself establish a hosting failure, and these changes cannot bypass that reader's network restrictions.

When asking an assistant to review the deck, share `presentation.html` or upload `presentation.txt`.

## Interactive app

- **Explore:** a custom isometric SVG city map, selectable buses, zoom controls, and a building-layer toggle. This is an illustrative Kochi corridor, not a geographic navigation map or a WebGL scene.
- **Journey planner:** choose southbound stops between Aluva and Marine Drive, swap stops, validate the direction, and preview the matching demo buses.
- **Bus details:** crowd/seat filters, estimated fares, and an expandable stop-by-stop trip preview.
- **Saved trips:** bookmark routes and restore them from browser-local storage.
- **Owner dashboard:** sample fleet metrics, demand chart, bus drill-down, and CSV export.
- **Responsive layout:** desktop sidebar becomes bottom navigation on small screens.

**Demo only:** all bus locations, arrival times, fares, occupancy figures, and business metrics are illustrative. No live GPS, notifications, payments, authentication, or backend telemetry are connected. Journey planning supports one demo southbound corridor; real routing requires an appropriate data source. Saved routes stay in the current browser, not an account.

```bash
npm ci
npm run dev -- --host 0.0.0.0
npm test             # interaction tests in jsdom
npm run typecheck    # TypeScript validation
npm run build:pages  # production build + refresh docs/ for Pages
```

App source lives in `src/App.tsx` and `src/app/`; interaction tests are in `tests/`.

Built with React + Vite + Tailwind CSS. The production build is a **single self-contained `index.html`** (no server, no routing config), so it can be hosted anywhere — including GitHub Pages.

---

## Fix the current GitHub Pages site

The live URL is **https://bhaveshishere.github.io/BusConnect/**.
Pages must serve the compiled site, not the repository root: the root
`index.html` loads `/src/main.tsx`, which browsers cannot run directly.

For the quickest fix, open [Settings → Pages](https://github.com/bhaveshishere/BusConnect/settings/pages),
keep **Deploy from a branch**, and change the folder from **`/ (root)`** to
**`/docs`** on **`main`**, then **Save**. Wait for the Pages deployment to finish.

## Present it now (no build needed)

The ready-to-host presentation (with the app at `?app=1`) is already built at **`docs/index.html`**.

### Option 1 — GitHub Pages, no build step (recommended, 2 minutes)

1. Create a new repository on GitHub (public).
2. Upload the **contents of the `docs/` folder** to the repository. Or, if you uploaded the whole project, keep `docs/` where it is.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Branch: **`main`**, folder: **`/docs`** → **Save**.
6. Wait ~1 minute. Your deck goes live at:
   `https://<your-username>.github.io/<repo-name>/`

Every time you update `docs/index.html`, the site updates automatically.

### Option 2 — Automatic build with GitHub Actions

1. Upload the **whole project** (source included) to a GitHub repository.
2. Open **Settings → Pages → Source** and select **GitHub Actions**.
3. Push to `main`. The included workflow (`.github/workflows/deploy.yml`) installs, builds and deploys automatically.

> Merge the workflow into `main` before selecting GitHub Actions. If needed, run **Actions → Deploy to GitHub Pages → Run workflow** on `main`. The workflow requests only the permissions it needs; no repository-wide write permission is required. Approve the `github-pages` environment if your repository requires it.

---

## Run locally

```bash
npm ci
npm run dev      # local preview
npm run build    # produces dist/index.html (single file)
npm run preview  # serve the production build
```

Node 22 recommended (Vite requires Node 20.19+ or 22.12+).

## Refresh the prebuilt file after edits

```bash
npm run build:pages
```

Commit the updated `docs/index.html` and `docs/.nojekyll` to `main` and branch-based Pages will redeploy. If using the GitHub Actions option instead, just push source changes to `main`; no generated files need updating.

---

## Pitch deck presenting controls (`?deck=1`)

| Key / action | What it does |
| --- | --- |
| `→` `Space` `Enter` / click right | Next slide |
| `←` `Backspace` / click left | Previous slide |
| Swipe left / right | Navigate on touch screens |
| `N` | Toggle speaker notes (script, speaker, timings) |
| `G` | Slide overview grid |
| `F` | Fullscreen |
| `T` | Start / pause the 5-minute pitch timer |
| `R` | Reset the timer |
| `1` – `9` | Jump to a slide |
| Printer icon | Export a PDF (one 1280×720 slide per page) |
| Download icon | Download this project as a ZIP (also at `/bus-connect-deck.zip`) |

**PDF tip:** click the printer icon → Destination **Save as PDF** → Margins **None** → Background graphics **ON**, Landscape. You get a clean 13-page PDF handout.

**Screen-sharing tip:** press `N` to hide the notes panel before sharing your screen. The notes themselves are a complete ~4:40 script for the 5-minute slot.

---

## Project structure

```
index.html                    entry point
src/
  App.tsx                     loads the deck
  index.css                   theme, fonts, animations, print styles
  deck/
    Deck.tsx                  presentation engine (keyboard, timer, notes, overview, PDF)
    ui.tsx                    slide frame, route bar, logo, crowd badges
  slides/
    index.tsx                 slide registry + speaker notes + timings
    part1.tsx                 slides 1–5  (title, problem, solution, novelty, architecture)
    part2.tsx                 slides 6–9  (edge telemetry, O-D math, calibration, rider app)
    part3.tsx                 slides 10–13 (owner dashboard, risks, roadmap, thanks)
docs/index.html               prebuilt deck for GitHub Pages
public/bus-connect-deck.zip   downloadable copy of this project
```

## Content notes

- Route names, stop names and figures (Aluva, Edappally, Kaloor, ₹14,280, etc.) are **illustrative sample data** set in Kochi. Replace them in `src/slides/part2.tsx` and `src/slides/part3.tsx` to match your pilot corridor.
- The narrative follows the submitted idea document: low-cost edge telemetry, O-D ticket-decay math, passive Wi-Fi/BLE probe calibration, confidence tiers, a dual-sided UX, risks and a 3-phase rollout.
- Event details are hard-coded on the title slide: 13 & 14 December 2026, Google Meet.

---

Made for **Team De Novo** — every idea counts, and so does every seat. 🚌
