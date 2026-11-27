# Design languages

A design language is a small set of rules that makes every part of a screen look like it came from the same world. Every artifact gets one, named, with its grammar written down before the code.

The operating system is not a design language. See "Platform" at the end.

## Writing a grammar

Six lines, before any markup:

| Line | Question | Example: an optical bench |
| --- | --- | --- |
| **Material** | What is it made of? | Black anodised metal and coated glass |
| **Light** | Where is the light, and what emits? | One soft light from above; nothing emits |
| **Geometry** | Radius, borders, how parts join | Cylinders and rings; seams, not borders |
| **Type** | Voice and how it is applied | Condensed capitals, engraved and filled with paint |
| **Colour** | Ground, ink, the one accent | Near-black, white paint, amber index mark |
| **Motion** | What moves, and how heavy is it? | Rings turn with mass; blades close together |

Then two more:

- **Its cliché.** Every language has a lazy version. Name it, and do not ship it.
- **The signature.** One thing from the subject that the language's stock kit does not contain.

## Where a language comes from

1. **The user names one**, or points at a reference. That is the language. Take a reference's grammar (proportions, type scale, how states behave), not its artwork: no copied illustrations, logos, icons or exact screens, and no pasted code unless its licence allows it and the artifact credits it.
2. **The subject's world.** Where does this subject live when it is not on a screen? A workshop, a pressroom, a lab bench, a shop counter, a cockpit, a score, a field notebook. Build the language from the objects there.
3. **The atlas below**, when the subject does not suggest one. Pick the one whose material suits the job, then bend it toward the subject.

Do not use the same language twice in a row.

## Atlas

Each entry: grammar in a line, the cliché to avoid, and what kind of hero it favours.

| Language | Grammar | Its cliché | Hero it favours |
| --- | --- | --- | --- |
| **Kinetic type** | No material at all: letterforms and one flat colour; a variable face whose weight and width are driven by data | Text that wiggles for no reason; a marquee | The numerals or the word itself |
| **Atmosphere and glass** | A computed field of light edge to edge, a few panes of dark glass for the numbers, very light type at very large size | Frosted cards over a blurred blob; grey text on blur | The field, driven by one real variable |
| **Holographic sticker** | Glossy white, die-cut shapes, foil that runs with the pointer, a wide rounded display face | Rainbow gradient text; glitter on everything | The stickers themselves |
| **Pro tool** | Neutral dark bench, hairlines, a crosshair, mono values, no accent but the data | A dark dashboard of identical cards | One computed shape to work inside |
| **Neo-brutalism** | Flat saturated blocks, thick black borders, hard offset shadows, heavy grotesk | The same yellow-pink-black trio with a tilted sticker; a shadow on every element | A flat-drawn object; colour blocks that encode state |
| **Swiss / editorial** | Visible grid, one grotesk in two weights, huge against tiny, black and white with one signal colour | A big word in a corner and nothing else considered | Measurement: scales, captions, real numbers |
| **Print proof** | Paper sheet on a dark desk, mono and serif, spot inks, proofreader's marks | Fake coffee stains, torn edges, handwriting fonts | The marked-up sheet itself |
| **Lit instrument** | Dark ground, one emissive colour, segment or dot-matrix numerals, thin rules | Neon glow on everything, fake radar sweeps | A display or gauge showing a live value |
| **Optical / machined** | Metal cylinders, engraved paint-filled type, glass with a coating sheen | Brushed-metal gradients and screws in the corners | The instrument's own rings, scales and blades |
| **Hardware panel** | One painted surface, pressable keys, LEDs, an LCD window | Skeuomorphic wood and leather | The device's real control layout |
| **Soft modern** | White or near-black page, large quiet tiles, tight grotesk, mono labels, pills | A bento of stat tiles with nothing to do; grey on grey | One physical object with weight |
| **Terminal** | One mono face, a character grid, box-drawing lines, colour as status | Green on black with a typing animation | Dense aligned data, live key bindings |
| **Blueprint / drafting** | Line drawing on a tinted ground, dimension lines, title block, one line weight for each meaning | White lines on royal blue with a grid and nothing drawn | A plan or section drawn to scale |
| **Cartographic** | Contours, hatching, a legend, small italic labels, muted earth inks | A dark map with glowing dots | The map and its key |
| **Signage / wayfinding** | Huge type, pictogram-like shapes, two or three flat colours, arrows | Airport yellow by reflex | A board that updates |
| **Risograph** | Two or three spot inks overprinted, visible grain, slight misregistration | Pink and blue because that is what riso looks like | Overlapping ink shapes that carry data |
| **Ledger / bureau** | Ruled paper, tabular numerals, stamps, columns that total | Parchment and script fonts | The sheet and its running total |
| **Laboratory** | Enamel white, etched glass, fine graduations, cautious colour | Sci-fi hologram blue | A graduated vessel, a trace, a specimen grid |
| **Arcade / bitmap** | Pixel grid, limited palette, chunky type, frames of animation | Random 8-bit nostalgia unrelated to the subject | A sprite or tile field that is the data |

The first rows are contemporary. Print proof, risograph, ledger, hardware panel, optical, blueprint and cartographic are analog languages: reach for them when the user asks or when the subject is itself from that world, not by habit.

The atlas is a starting point. Most good artifacts end up in a language that is not on it.

## Variety

Before starting, look at what you made last in this conversation and choose differently on at least three of the six lines. If the last artifact was dark, emissive and condensed, this one might be paper, ink and serif.

## Platform

An artifact can be installed as a Mac or Windows app. That changes how it must **behave**, not how it should **look**.

- The best third-party apps on each system are unmistakably their own in look and completely native in behaviour: every shortcut, menu and dialog is where that system's users expect it.
- So: original language from this file, platform manners from `deckle-macos` or `deckle-windows`.
- Never draw fake window chrome: no painted traffic lights, no painted minimise, maximise and close buttons.

### The stock platform look, only on request

If the user asks for an app that looks like the system's own apps:

- **macOS:** system font at 13px, hairline separators, tinted source list, unified toolbar, inspector, 6px radius, one accent for selection.
- **Windows 11:** Segoe UI Variable at 14px, tinted base with lighter layers, 1px strokes, 4px and 8px radius, navigation pane with an accent pill, command bar.

Even then the stage is yours: put the product's own hero there.
