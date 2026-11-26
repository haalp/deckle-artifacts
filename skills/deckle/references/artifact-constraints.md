# Artifact constraints

What is different about designing for a Claude Artifact rather than a website.

## One file

Markup, styles and script live in a single HTML document. No build step, no local imports.

- Most pages need no library. When one does real work, load one pinned build from a CDN (`react@18.3.1`, never `@latest` or a bare name).
- Fonts: link Google Fonts directly and declare a fallback stack, so the page still reads if the font does not load.
- Generative or decorative graphics go on a `<canvas>`. Do not hand-write long SVG paths.

## Themes

The page renders in the viewer's theme. The host may set `data-theme="dark"` or `data-theme="light"` on the root element, or set nothing, in which case only `prefers-color-scheme` applies.

Pattern:

```css
:root {
  /* full light palette here, every token */
  --paper: #f6f7f4; --ink: #15181a; --rule: #c9cec8; --accent: #c8321e;
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --paper: #121516; --ink: #e9ece8; --rule: #33393a; --accent: #ff6a4d;
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --paper: #121516; --ink: #e9ece8; --rule: #33393a; --accent: #ff6a4d;
  color-scheme: dark;
}
body { background: var(--paper); color: var(--ink); }
```

- Every token is defined in the bare `:root` first. A colour that exists only inside a media block is the classic unreadable-artifact bug.
- Style elements through tokens only. Never put element rules inside the theme blocks.
- Design the second theme; do not invert the first. Check the accent on both backgrounds.
- A page that commits to one visual world may be single-theme on purpose: skip the theme blocks, set background, every colour and `color-scheme` explicitly.

## The frame

- An app fills the window: `height: 100%` on `html`, `body` and the shell, with regions that scroll on their own (`app-shell.md`). This is the default form.
- A page for reading is sized to its content. `100vh` is unreliable inside a frame either way.
- Keep a side gutter of at least 16px at every width.
- At about 400px, rows wrap or stack. Only tables, code and diagrams may be wider than the screen, each inside its own `overflow-x: auto` container. The body never scrolls sideways.
- Images get `max-width: 100%`.
- Grid columns are `minmax(0, 1fr)`, not `1fr`. A bare `1fr` column grows to fit a wide table or a `max-content` strip and pushes the whole page sideways, even when that child has its own scroll container. This is the most common cause of a broken phone layout.
- `scripts/shots.mjs` renders the file at 390px and 1440px and warns when the page scrolls sideways.

## Complete at rest

The first frame is what a thumbnail and a shared link show.

- Everything meant to be read is visible on load.
- A tool opens in a realistic working state, with the user's data or clearly labelled sample data. Never an empty shell.
- Entrance animation starts from a visible state. No `opacity: 0` waiting for an observer.

## State

- Browser storage belongs to one viewer in one browser, can come back empty, and can throw. Wrap every access in `try/catch`, keep the working copy in a variable, and use storage only for conveniences such as a remembered filter.
- Give every form control a stable `id`.

## The name

The `<title>` is how the artifact is found later among dozens. Two to four words, a real noun phrase, no explanation after a dash or colon. "ISO Paper Sizes", not "Dashboard" and not "Paper Sizes - An Interactive Guide".
