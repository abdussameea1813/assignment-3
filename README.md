# React Card Deck Masterclass

## Quick start
1. Open `index.html` in a browser (serve with a static server for best results; local file works with UMD + Babel).
2. The app is built with React UMD + Babel (no bundler needed). Files:
   - `index.html`
   - `DeckUtils.js`
   - `Card.js`
   - `App.js`

## Features
- Deal 5 / Deal 7
- Draw, Reset, Wildcard, Toss, Regroup
- Click deck to draw
- Export/Import hand as JSON
- Keyboard shortcuts

## Keyboard Shortcuts
- `D` — Draw
- `R` — Reset
- `W` — Wildcard
- `T` — Toss selected card
- `G` — Regroup (shuffle hand)
- `1`..`9` — Deal that many cards

## Notes
- Tailwind used via CDN; components use Tailwind utility classes.
- LocalStorage persists `deck` and `hand`.
