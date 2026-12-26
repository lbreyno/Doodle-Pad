# Doodle Pad

A playful, offline-ready iPad drawing studio designed for kindergarten-aged children (3–5 years old). Built with oversized touch targets, textured brushes, cheerful sound effects, die-cut stickers, coloring pages, and one-tap saving to the iPad Camera Roll.

**Live app:** https://lbreyno.github.io/Doodle-Pad/

> **Suggested GitHub description:** A playful, offline-ready iPad drawing studio for kindergarten kids with textured brushes, fun sound effects, stickers, coloring pages, mirror magic, and Camera Roll saving.

## Features

- **8 tactile drawing tools** with color-responsive icons and 3 visual brush sizes:
  - **Crayon** (textured wax grain)
  - **Marker** (bold smooth felt-tip)
  - **Paint** (rich gouache bristles)
  - **Rainbow** (cycling spectrum ribbon)
  - **Glitter** (sparkling wand with stamped stars)
  - **Spray** (soft paint splatter)
  - **Fill Bucket** (coloring-page-aware flood fill that stays inside the lines)
  - **Eraser** (cleans paint without harming the paper or coloring outlines)
- **Fun sound effects** generated live in the browser via the Web Audio API (crayon scratch, marker glide, rainbow pentatonic chimes, glitter bells, spray fizz, paint splash, sticker pops, and camera shutter fanfare) — with a quick mute button for quiet time.
- **Die-cut sticker gallery** across 4 visual categories (*Animals*, *Nature*, *Fun*, and *Silly*). Stickers can be dragged, resized, rotated, flipped, duplicated, deleted, or stamped flat onto the canvas.
- **Paper & coloring pages**: 6 tactile backgrounds (including Chalkboard) and 6 bold coloring sheets (*Dino*, *Rocket*, *Garden*, *Rainbow*, *Ocean*, and *Bear*).
- **Mirror & kaleidoscope magic**: Toggle between normal, **Mirror 2×**, and **Magic 4×** symmetry drawing.
- **Save to Camera Roll & Fridge Gallery**: Captures a crisp PNG (with an optional Polaroid gallery frame, date stamp, and artist name) using the native iPad share sheet for direct **Save to Photos**, download fallback, or press-and-hold saving. Finished pictures are also kept locally in **My Art Gallery**.
- **Kid-friendly safeguards**: Touch-locked canvas to prevent accidental zooming/scrolling, undo & redo history, and a visual confirmation dialog before clearing a drawing.
- **Works offline on iPad**: Configured as a Progressive Web App (PWA) with local caching and IndexedDB storage—no accounts, ads, or backend required.

## Install on iPad (Offline)

This repository includes a GitHub Pages workflow (`.github/workflows/deploy.yml`) so it can be hosted for free over **HTTPS** (required by Safari for offline caching and the native **Save to Photos** share sheet).

1. Push this repository to GitHub.
2. In your repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Once deployed, open `https://<your-username>.github.io/<repo-name>/` in **Safari** on your iPad while connected to Wi-Fi and wait a few seconds for it to finish loading.
4. Tap Safari's **Share** button → **Add to Home Screen** → **Add**.
5. Launch **Doodle Pad** once from your Home Screen while on Wi-Fi so it caches everything—after that, it works fully offline.

> **Tip:** Turn on **Guided Access** (*Settings → Accessibility → Guided Access*) to keep little hands focused inside Doodle Pad without accidentally switching apps.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build into dist/
npm run lint     # TypeScript type-check
```
