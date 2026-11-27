# App shell

An artifact is opened in a wide panel on a computer. Unless the request is for something to read, build it as a **desktop app that fills the window**, not as a centred column of headings and tables. A quiet document page is the other kind of generic: nothing is wrong with it and nobody would remember it.

First decide whether the artifact is **one object** (`concepts.md`). An object on a surface needs no rail and no inspector; it only needs to fill the window and answer the hand. The regions below are for work that is really many things at once: records, files, a list and its detail.

Design at 1440 by 900. Check 1280 by 800. Make sure it stacks without breaking at 390.

## When it is an app, when it is a page

| Request | Form |
| --- | --- |
| Tool, calculator, tracker, dashboard, planner, catalogue, editor, game, explorer, anything with a control | App shell |
| Memo, report, plan, essay, letter, explainer that is read top to bottom | Page (single column, generous measure) |
| Unsure | App shell if the viewer will do something; page if they will only read |

## Fill the window

```css
html, body { height: 100%; }
.app { height: 100%; display: grid; grid-template-columns: 15rem minmax(0, 1fr) 21rem; }
.region { min-height: 0; overflow: auto; }   /* each region scrolls on its own */
```

- The app is exactly one screen tall. The page itself does not scroll.
- Regions are sized so their content **fits** at 1440 by 900. No scrollbars in toolbars, tab bars, rails or status strips, ever: if items do not fit, there are too many (`components.md`, "Fit, do not scroll").
- At most one region scrolls, vertically, and only because its content is a list that grows. Theme its scrollbar from the tokens.
- Never `100vh`. Use `height: 100%` from `html` down.
- Every grid column that holds content is `minmax(0, 1fr)`, and every scrolling region has `min-height: 0`.
- Below about 960px, drop to one column, set heights back to `auto`, and let the page scroll.

## Regions

Pick the regions the job needs. Do not add a region to look like an app.

| Region | Holds | Typical width |
| --- | --- | --- |
| Rail | What you are looking at: the list of things, filters, modes | 13 to 17rem |
| Stage | The one thing being worked on, drawn large | the rest |
| Inspector | Numbers and settings for the thing on the stage | 17 to 24rem |
| Strip | Transport, search, global controls | one row, top or bottom |

Common arrangements: rail + stage + inspector (three-pane), strip + stage (instrument panel), rail + list + detail (catalogue), stage only with a strip (single instrument).

## Scale contrast

Generic apps are evenly medium: every number 14px, every box the same weight. Decide what is huge and what is small.

- One element on the stage is very large: a readout, a word, a drawing, a grid of keys. It should be readable from across the room.
- Supporting data is small, dense and aligned. Labels are quieter than values.
- The window should look deliberate when squinted at: one big shape, a few medium ones, texture.

## Commit to the character

Set Expression to 4 for an app unless told otherwise. That means taking the subject's world all the way through the chrome, not only the palette:

- Controls look like what they control (a segment display for a kiln temperature, keys for a sequencer, price stickers for a shop till).
- Borders, radius and shadow follow one physical idea: ruled paper, painted metal, stuck-on labels, a lit display. Not one of each.
- Colour can be loud when the subject is loud. Flat saturated blocks with hard edges are fine; so is near-black with one hot colour. What is not fine is a colour picked because it was the default.

## Open in a working state

- Real or clearly labelled sample content in every region. Never an empty shell with "No items yet".
- Something is already selected, and the stage shows it.
- Every control does something. If a button would do nothing, it is not there.
- Selecting, filtering and editing update the stage immediately, without a reload.

## Not a marketing page

No hero, no feature cards, no testimonials, no footer. An app has no "Get started" button; it has already started.
