# Directions

A direction is five decisions. Take each one from the subject.

## The procedure

1. **Burn the first idea.** Write down the palette, font and layout you would reach for automatically. You may not use that combination.
2. **Answer each axis from the subject's world.** Where does this subject live when it is not on a screen? A workshop, a ledger, a lab bench, a kitchen pass, a shipping dock, a score, a field. Borrow from there.
3. **One signature move.** A single strong idea, carried through. Two is a costume.
4. **Check for sameness.** If this direction would fit your last three artifacts equally well, it came from habit. Go back to 2.

## Three dials

Set these before the axes. They turn a vague steer into a setting, and they give the user words to move you with.

| Dial | 1 | 3 | 5 |
| --- | --- | --- | --- |
| **Expression** | Plain document. System-level restraint. | A clear character, quietly held. | The subject's world taken all the way. |
| **Density** | One idea per screen. | Comfortable reading. | Operated daily: tight rows, small type. |
| **Motion** | None. | Response, continuity and one signature motion. | Motion is the point. Never above 3 for a tool. |

Defaults by request: memo, plan or report `1 / 3 / 1`; tool, dashboard or any app `4 / 4 / 3`; explainer `3 / 3 / 2`; landing page, game or showpiece `5 / 2 / 3`.

Steering words map to dials. "Bolder" raises Expression by one. "Quieter" or "plainer" lowers it. "Denser" and "airier" move Density. "Calmer" lowers Motion. Move one dial one step per request and say which.

## Axis 1: Structure

How the screen is organised. For an app, first choose the regions (`app-shell.md`), then pick the form the stage takes from the list below. Pick the form that people in this field already use.

| Form | Good for |
| --- | --- |
| Ledger: ruled rows, right-aligned figures, totals | budgets, logs, comparisons |
| Spec sheet: label/value pairs, a scaled drawing | products, standards, hardware |
| Timetable: time down one side, tracks across | schedules, itineraries, rosters |
| Instrument panel: a few gauges, state before numbers | monitoring, status, health |
| Broadsheet: columns, a lead item, uneven weights | news, digests, reports |
| Field notebook: dated entries, margins, annotations | research, journals, changelogs |
| Index cards: small independent units you can reorder | recipes, flashcards, backlog |
| Catalogue: a grid of things with one consistent caption form | collections, galleries, inventories |
| Map and legend: a spatial view with a key | places, networks, floor plans |
| Receipt or ticket: narrow, monospaced, itemised | orders, summaries, confirmations |
| Worked example: problem, steps, result | explainers, calculators, tutorials |
| Single column letter: one voice, generous measure | memos, essays, proposals |

Banned as a default: nav bar, centered hero with two buttons, three feature cards, testimonial strip, call-to-action band, footer. That is a template. Use it only when the user asks for a marketing page and each section has real content.

## Axis 2: Type voice

Choose a voice, then a face. Always declare a fallback stack. All of these are on Google Fonts.

| Voice | Display | Body |
| --- | --- | --- |
| Engineering drawing | Archivo, Barlow Condensed | IBM Plex Sans, IBM Plex Mono |
| Newsroom | Gloock, Young Serif | Source Serif 4, Libre Franklin |
| Bookish | Fraunces, Literata | Newsreader, Crimson Pro |
| Lab report | Spectral | Public Sans, JetBrains Mono |
| Terminal | Martian Mono, Fragment Mono | same face, one weight lighter |
| Signage | Big Shoulders Display, Oswald | Hanken Grotesk |
| Friendly tool | Bricolage Grotesque, Figtree | Onest, Rethink Sans |
| Typewritten | Courier Prime | Bitter, Zilla Slab |
| Contemporary quiet | Instrument Serif | Instrument Sans, Schibsted Grotesk |
| Accessible plain | Atkinson Hyperlegible | Atkinson Hyperlegible |

Rules:

- Two families at most. One is often enough.
- Inter, Roboto, Poppins, Montserrat, Open Sans and Space Grotesk are the faces a model picks when it has not chosen. They need a reason.
- Set a type scale (for example 0.8 / 1 / 1.25 / 1.6 / 2.4 rem) and stay on it.
- Body text near 65 characters per line. `text-wrap: balance` on headings.
- `font-variant-numeric: tabular-nums` wherever digits sit in columns.

## Axis 3: Colour source

Take colour from the subject's physical world, then tune it for contrast.

- Name the materials: blueprint paper and graphite, enamel and brass, chalk and slate, thermal receipt paper, oxidised copper, safety orange on concrete, oscilloscope phosphor, linen and iron-gall ink.
- One accent, spent at one or two named **colour moments** (the primary action, the current state, the figure that matters). If everything is accented, nothing is. To add a third moment, remove one first.
- Show the real thing (the product, the data, the object) before reaching for a decorative gradient or blob.
- Neutrals lean slightly toward the accent's hue. Pure `#000` on pure `#fff` reads as unstyled.
- Semantic colours (good, warning, critical) are separate from the accent.
- Text contrast at least 4.5:1, large text 3:1, in both themes.

Burnt combinations (need a reason):

- purple-to-blue gradient, anywhere
- slate-900 background with an indigo-500 button
- near-black with one acid green accent
- warm cream, serif headings, terracotta accent
- gradient-filled headline text
- frosted glass cards over a blurred blob

## Axis 4: Density

Decide how much is on screen, from the job.

- **Operated daily** (tools, dashboards): dense, small type, tight rows, summary first.
- **Read once** (explainers, reports): one column, generous measure, few interruptions.
- **Glanced at** (status, tickets): very few elements, large, high contrast.

Whitespace is not automatically good taste. A dashboard with one number per screen is as generic as a wall of cards.

## Axis 5: Signature move

One memorable thing. Examples:

- a diagram drawn to true scale
- a real unit ruler along one edge
- row numbers and ruled lines, like a ledger
- one oversized figure that the rest of the page explains
- a control that looks like the physical thing it adjusts
- a colour band that encodes the data rather than decorating it
- a layout that follows the subject's shape (a route, a timeline, a floor plan)

The move must encode something true. A number badge on a section means there is a sequence. A divider means the content changes. If it encodes nothing, remove it.

## Shape and depth

- Radius, border and shadow are assigned by role. Decide which one element earns a shadow.
- One radius value for the system, or zero. Not `rounded-2xl` on every box.
- Prefer a hairline rule to a card. Most groups do not need a container at all.
- Motion: only where it explains a change of state. Always inside `prefers-reduced-motion: no-preference`, always starting from a visible resting state.
