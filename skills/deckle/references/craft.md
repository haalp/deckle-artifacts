# Craft: making it striking

"Not generic" is the floor. The aim is an artifact someone would screenshot. That takes a hero, a material, a light, and detail, all from the same world.

Striking is not the same as loud. A printer's proof with two pencil colours can stop someone as surely as a neon panel. What stops people is commitment: every part of the screen made of the same stuff.

## The hero

One thing on the stage carries the product.

- It is **drawn in code**: SVG, canvas or CSS. No image files, no stock illustration.
- It is **driven by real data**: it changes when the numbers change.
- It is **large**: it owns the stage and can be read from across the room.
- It **moves with weight** (`motion.md`).
- It is **the subject's own object**: an iris that stops down, a lens barrel with its engraved scales, a needle on a dial, the glow in a kiln's spy hole, a record leaving its sleeve, a proof sheet with pencil marks.

Test: delete the hero. If what is left is a form with a table, the hero was doing its job. If nothing changes, there was no hero.

## Material and light

Pick one material and one light source, and hold to both everywhere.

| Material | How to build it |
| --- | --- |
| Machined metal | Vertical or horizontal gradient bands for a cylinder, hairline highlights on edges, knurling from `repeating-linear-gradient` or an SVG pattern, engraved type in a condensed face |
| Glass | Radial gradient, a faint coloured sheen, a bright edge on the lit side, one small glint. `backdrop-filter` only when something real is behind it |
| Paper | Off-white with grain, ink that is flat, shadows outside the sheet and none inside it |
| Plastic and rubber | Flat colour, a top highlight and a bottom shade on each key, pressed state that goes down |
| Lit display | Dark ground, emissive colour, segments or dots, glow only on what is lit |
| Print | Flat spot inks, overprint with `mix-blend-mode: multiply`, halftone from `radial-gradient`, visible registration |

| Light field | A gradient computed from one real variable (sun elevation, temperature, hue), drawn edge to edge, with a radial source where the light is. Never a stock mesh gradient |
| Glass pane | A dark tint, `backdrop-filter: blur() saturate()`, a hairline light border, over something that is really behind it. Solid fill under `prefers-reduced-transparency` |
| Variable type | A variable face whose axes are set from data with `font-variation-settings`; the glyph that changed is squeezed and springs back |

More unusual materials (scratch foil, stamped foil, iridescent film, holographic foil, handmade paper, translucent plastic, stamp ink) have recipes in `concepts.md`.

- **One light.** Decide where it is. Every highlight faces it, every shadow falls away from it.
- **Three depths at least:** ground, surface, object.
- **Glow is light from something that emits:** a display, an LED, heat. Never a halo behind a card.
- **A gradient is lighting or a physical property** (heat, depth, curvature). Never wallpaper.
- **Texture:** flat digital colour looks synthetic. Add grain with an SVG `feTurbulence` overlay at low opacity, or the material's own pattern. It also hides banding.

## Drawing without image files

- **SVG** for objects with parts: dials, scales, instruments, diagrams, blades, text on a path.
- **Canvas** for anything generative or numerous: particles, waveforms, fields, contour lines, bokeh.
- **CSS** for materials: layered gradients as light, masks, blend modes, `filter: blur()` when blur means something.
- **Type as image:** very large glyphs and numerals are the cheapest strong picture there is.

Never fake a photograph with a blurred blob.

## Type with drama

- One element set huge in a display face with character. Tight tracking at large sizes. Tabular numerals.
- Labels small, in a contrasting face (mono or condensed), with real units.
- On an app screen the largest text is at least eight times the smallest.
- Engraved capitals, text on a curve, rotated labels: where the material would have them.

## Detail that is true

Density of considered detail reads as quality: tick marks, a second scale (feet beside metres), index marks, legends, counting labels, key hints. Each one encodes something real. A decorative serial number, a fake version tag or a made-up micro-label is an invented fact.

## Colour atmosphere

- Build the palette around a temperature and a place (kiln heat, cold optics, newsprint, a shop counter), not around a hue from a framework.
- Tint the neutrals toward it. Pure black and pure white only when the language demands them.
- The accent should look like it is made of something: paint, ink, light.
- Data may bring its own colours (grade stickers, stop colours on a lens, band colours). That is content, not chrome, and does not count against the budget.

## Response

Pressed things go down and come back. A dragged ring follows the pointer exactly. Hero controls answer the pointer, the wheel and the arrow keys. Cursor-following light or tilt only on a glossy material, and only a little.

## The bar

After rendering, before shipping, answer these about the desktop screenshot:

1. **Concept.** Say in five words what object this is. Then say what each of its parts does. If you cannot, there is no concept.
2. **Thumbnail.** Shrink it to 320px wide. Is there one shape you would recognise tomorrow?
3. **Swap.** Put another product's name on it. If it still fits, it is generic.
4. **Hero.** Point at the thing someone would screenshot.
5. **Light.** Can you say where the light comes from? Can you count three depths?
6. **Zoom.** At 200%, anywhere on screen, is there something considered?
7. **Sibling.** Next to the last three artifacts you made, does it look like their sibling? It should not.
8. **Use.** Can the main job be done with the keyboard alone, and is every label readable?

For each "no", make one revision.
