# Concept: what object is it?

Before layout and before language, decide what the artifact *is*. The ones people remember are rarely a screen with panels. They are **one object** the viewer recognises and wants to handle.

## The question

If this were a thing you could pick up, stand in front of, or find in a drawer, what would it be?

| Request | The panel answer | A contemporary answer | An analog answer, on request |
| --- | --- | --- | --- |
| Timer | Digits and a start button | Numerals that lose weight as the time runs out, crossed by a slab of colour | A cassette whose side is the session |
| Habit tracker | A grid of checkboxes | A sheet of holographic stickers for this month | A stamp card |
| Colour picker | Three sliders and a swatch | The shape of the gamut at this hue, to pick inside | A fan of paint chips |
| Daylight, weather | Icons and numbers | The window as the sky at that minute | A barometer dial |
| Meeting planner | A table of time zones | Bands of day and night sliding against each other | A paper wheel chart |
| Invitation | Hero, details card, RSVP form | A foil pass that answers the light | A card you scratch |
| Explainer | Headings and a diagram | The specimen itself, computed and alive | A museum plate |
| Dashboard | Stat tiles | One living form that carries the main number | The instrument that measures it |

The table is there to loosen the reflex, not to be copied. Use an object the list does not have.

## Now, not then

"What object is it?" pulls toward the attic: cassettes, typewriters, paper wheels, wax seals, brass. Nostalgia is a default too. Unless the subject is itself old, or the user asks for it, answer with something of this decade:

- **Type itself.** Numerals whose weight and width are driven by the data.
- **A field.** The whole window as computed colour: a sky, a gamut, a film.
- **Glass and light.** A few dark panes over something luminous that is really behind them.
- **Foil and stickers.** Die-cut, holographic, glossy: things people collect now.
- **A living form.** A fluid, an orb, a flock, generated and never the same twice.
- **A tool surface.** Hairlines, a crosshair and one computed shape: software made for people who are good at something.

An analog object is still right when the mapping is so exact that refusing it would be a loss, and always when the user asks.

## Different silhouettes

Squint at the artifact: what is its outline? Choose one form family for the hero, and never use the same family twice in a row.

| Family | Squinted, it is | Example |
| --- | --- | --- |
| Typographic | A few enormous glyphs | A timer made of numerals |
| Field | One soft gradient edge to edge | A sky |
| Computed shape | One hard, irregular outline | A gamut slice |
| Organic | Scattered soft die-cut shapes | Stickers |
| Circular | One disc | A film in a loop |
| Blocks | Hard rectangles with offset shadows | A shop till |

If two artifacts in a row would squint to the same thing, change the family before changing the colours.

## The mapping must be true

An object is not a costume. Each of its parts has to do the job of a part of the interface. Write the mapping down, three to five rows, before building.

| Cassette | Focus timer |
| --- | --- |
| One side of the tape | One session |
| Tape left on the supply reel | Time left |
| Counter | Turns of the take-up reel |
| Flipping the tape | Starting the next session |

| Paper wheel | Meeting planner |
| --- | --- |
| A ring | A city's day |
| How far a ring is turned | Its time difference |
| The arm | One instant, everywhere |

If you cannot fill the table, the object is decoration. Pick another, or build an honest app shell.

A true mapping also pays you back: real mechanics hand you **detail that is true** for free. Tape runs at 4.76 cm a second; a pack's radius follows from the tape on it; a reel turns faster as it empties. A soap film's colour follows from its thickness. You do not have to invent a single number.

## One object, whole window

- The object is the stage. It takes most of the window and sits on a quiet surface: a mat, a cloth, a desk, a plate.
- Controls live on the object or beside it as its natural accessories: deck keys under a tape, name tags beside a wheel, a reply slip beside an invitation.
- It answers the hand: drag, turn, scratch, press, flip. Every one of those has a keyboard equivalent and a visible label.
- It opens in a state that shows how it works: one disc already half scratched, the arm already on now.
- What it knows is real: the viewer's own time zone, today's date, their own input. Anything else is labelled as sample.

## When not to

Dense data work, with many records to sort, filter or edit, wants an app shell (`app-shell.md`). Reading wants a page. Do not force an object onto a spreadsheet.

## Unusual materials

Recipes for materials beyond the basics in `craft.md`. Use one where the object would really be made of it.

| Material | Recipe |
| --- | --- |
| **Scratch-off foil** | A canvas filled with a metallic gradient, speckle and fine rings. Erase with `globalCompositeOperation = "destination-out"` along the pointer's path. Track coverage on a coarse grid and let go of the rest past about two thirds. Throw a few flakes as particles from each stroke |
| **Stamped foil lettering** | A gold or silver gradient clipped to the text, wider than the text, whose `background-position` follows the pointer. The linter flags gradient text; allow it with the reason that it is foil |
| **Holographic foil** | Stacked gradients: a wide diagonal rainbow at low saturation, a narrow bright sheen, a fine repeating line pattern, combined with blend modes, positions tied to the pointer or to tilt. Only on something that would really be foil: a ticket, a seal, a pass |
| **Iridescent film** | Compute it. Reflectance at each wavelength is `sin^2(2 pi n d / lambda)`; integrate against colour matching functions into a lookup table from thickness to RGB; draw per pixel on a canvas |
| **Handmade paper** | `feTurbulence` into `feDisplacementMap` on the sheet's own shape gives a deckle edge. Put the filter on a pseudo-element so the text stays sharp. Grain on top, shadow outside only |
| **Risograph** | Two or three spot inks, `mix-blend-mode: multiply`, the second ink shifted a pixel or two, halftone from an SVG pattern |
| **Translucent plastic** | Draw the insides first, then the shell at partial opacity. Cut windows with `fill-rule: evenodd`. One diagonal highlight for the glass |
| **Stacked card** | Each layer a group with its own drop shadow from the same light. Put the shadow on a wrapper so it does not turn when the layer does |
| **Stamp ink** | A border and capitals in one ink, turned a few degrees, edges roughened with a small displacement filter, multiplied onto the paper, landing with a short overshoot |
| **Mechanical counter** | Columns of digits moved with `translateY`. A wheel moves only while the one to its right passes nine |
| **Letterpress** | Ink colour with a hairline of light on the lower edge. For a blind deboss, paper colour a shade darker with a light edge below and a dark edge above |

Glossy materials answer the pointer: the sheen moves and the object leans a few degrees toward it, on a spring. Matt materials do not.
