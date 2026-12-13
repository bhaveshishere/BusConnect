# Bus Connect — Pitch Deck (Team De Novo)

An interactive 13-slide pitch deck for **Bus Connect**, presented at **IEEE TECHSORTIUM · Phase 2 — DHRUVA** (powered by IEEE YESS'26) by **Krishnapriya V** and **Bhavesh B Nair**.

Built with React + Vite + Tailwind CSS. The production build is a **single self-contained `index.html`** (no server, no routing config), so it can be hosted anywhere — including GitHub Pages.

---

## Present it now (no build needed)

The ready-to-host deck is already built at **`docs/index.html`**.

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

> The first deploy may ask you to allow the workflow to use Pages: **Settings → Actions → General → Workflow permissions → Read and write**, and approve the `github-pages` environment if prompted.

---

## Run locally

```bash
npm install
npm run dev      # local preview
npm run build    # produces dist/index.html (single file)
npm run preview  # serve the production build
```

Node 20+ recommended.

## Refresh the prebuilt file after edits

```bash
npm run build
cp dist/index.html docs/index.html
```

Commit the updated `docs/index.html` and Pages will redeploy.

---

## Presenting controls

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
