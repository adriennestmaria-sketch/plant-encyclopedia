# Plant encyclopedia

A phone-friendly reference for North American plants and house plants: browse by hardiness zone, soil, light, water, use, safety and more. Plain HTML, no build step.

- `index.html` holds the whole app. Plants are the lines in `RAW`, one per line.
- `data/names-2026-12.json` lists 383,492 accepted species, one genus per line: genus, family, plant group, species.
- `data/older-*-2026-12.json` maps older names to accepted ones, split by first letter.
- `data/usda-2026-12.json` lists plants with a USDA fact sheet or guide: accepted name, USDA symbol, common name, name USDA uses, family, invasive flag.
- `sw.js` keeps a copy on the phone so the app opens offline.
- Saved plants and notes stay in the browser of the device they were typed on.

Entries are drafts that no expert has reviewed. Verify toxicity and local invasive status before relying on them.

Names come from the [World Flora Online Plant List](https://wfoplantlist.org), December 2026, CC0.

`archive/world-care-sheets.txt` keeps the care sheets for plants from other regions, in the same format as `RAW`, in case they are wanted again.
