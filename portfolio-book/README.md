# Selected Works — a portfolio book

A portfolio website styled as a 3D hardcover coffee-table book lying on a dark wood desk.
It uses React and TypeScript with Vite. The page turns are custom CSS 3D, with no page-flip library.

```bash
cd portfolio-book
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/ (relative paths: host anywhere)
```

## Editing

| What | Where |
|---|---|
| Name, wordmark, email, socials, every headline and paragraph | `src/content.ts` |
| Project images | `media` fields in `src/content.ts` — `img('name', 'alt text')` loads `public/images/name.webp` (the LO Origins sculptures live there, resized to 1400px WebP) |
| Plates index | `plates` in `src/content.ts` — Wildlife and Kintsugi groups; each plate opens large in a lightbox |
| Spread layouts (one component per page) | `src/spreads/Spreads.tsx` + `src/styles/pages.css` |
| Cover design | `Cover` in `src/spreads/Spreads.tsx`, `.cover*` in `src/styles/book.css` |

Page typography uses container-query units (`cqi`), so layouts scale with the book.

## How the book works (`src/book/Book.tsx`)

- Each **leaf** is a sheet hinged on the spine: its front is a right-hand page and its back is the next left-hand page. A turn rotates it 0 → −180° with `rotateY`, so pages cross the gutter.
- While a paper page turns, it is re-rendered as **9 hinged strips**. Their relative angles curl the paper toward the free edge. Each strip is shaded from its world angle, and a moving **cast shadow** falls on the page underneath.
- Each leaf gets a real `translateZ`, so stacking and page-block thickness are physical rather than z-index tricks. Hard covers turn rigidly. Jumps such as *Get in touch*, the contents list and *Close* turn a block of pages at once.
- Only one turn can run at a time; input arriving mid-turn is ignored.

**Ways to turn a page:** click a page edge or the closed cover, drag a page corner (release to finish or cancel, with flick velocity), swipe on touch, use the ← / → buttons, or press ← → / PageUp / PageDown. Home or Esc closes the book and End jumps to the last page.

**Responsive:** on wide screens the book opens to two-page spreads. Below 900px wide, or in portrait, it becomes a single-page book with scrollable pages, and you keep your place when the window resizes.

**Accessibility:**
- `prefers-reduced-motion` replaces turns with an instant change and a short fade.
- *Text view* (also reachable from the skip link) opens the whole portfolio as one semantic document in a modal `<dialog>`.
- Hidden pages are `inert`, and changes of page are announced through a live region.
