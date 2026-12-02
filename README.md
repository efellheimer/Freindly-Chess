# Friendly Chess

A small chess teacher that runs in the browser. No account and no server.

- **Learn** — 20 short lessons, from the board and how each piece moves through check, castling, en passant, promotion, stalemate, and a simple plan.
- **Puzzles** — 12 easy puzzles, each with a hint.
- **Play** — a game against the computer on easy, medium, or hard. If a move leaves a piece hanging, the app says so in plain English and lets you take it back.

Progress is stored in `localStorage` on this device.

## Pages

`basePath` and `assetPrefix` are `/Freindly-Chess`, the name of this repository. `npm run build` writes the static site to `docs/`, and the same files are also kept at the repository root so GitHub Pages can serve either folder on `main`:

https://efellheimer.github.io/Freindly-Chess/

```bash
npm install
npm run verify
npm run build
npm run preview
```

The preview is at http://127.0.0.1:4173/Freindly-Chess/ .
