# Concept: what object is it?

Before layout and before language, decide what the artifact *is*. The ones people remember are rarely a screen with panels. They are **one object** the viewer recognises and wants to handle.

## The question

If this were a thing you could pick up, stand in front of, or find in a drawer, what would it be?

| Request | The panel answer | Object answers |
| --- | --- | --- |
| Timer | Digits and a start button | A cassette whose side is the session; an hourglass; a candle burning down |
| Invitation | Hero, details card, RSVP form | A card you scratch; a ticket with a stub; a matchbook that opens |
| Meeting planner | A table of time zones | A paper wheel chart whose rings turn |
| Explainer | Headings and a diagram | The specimen itself, held up and labelled |
| Habit tracker | A grid of checkboxes | A stamp card; a tally stick; a punch card |
| Itinerary | A timeline list | A strip of tickets; a folded map |
| Budget | A table with totals | A till receipt that prints; a ledger page |
| Quiz | Question cards | Scratch cards; a drawer of index cards |
| Dashboard | Stat tiles | The instrument that would measure it |
| Reading list, playlist | List rows | A shelf, a crate, a tape |

The table is there to loosen the reflex, not to be copied. Use an object the list does not have.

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
