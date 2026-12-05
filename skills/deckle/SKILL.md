---
name: deckle
description: Use before building or restyling any Claude Artifact people will look at or use (app, tool, dashboard, calculator, tracker, explorer, game, landing page, explainer). Produces original, striking interfaces in whatever design language fits or the user names, and keeps them free of the generic AI look (stock purple gradients, Inter everywhere, emoji headings, identical rounded cards, timid centred documents). Triggers on "artifact", "build an app", "make a dashboard", "make it look amazing", "this looks AI-generated", "less generic", "redesign this", or any named design language.
---

# Deckle

Two things look generated. The loud default: purple gradient, emoji headings, three rounded cards. And the quiet default: a tidy grey document, or a correct but anonymous app, where something with character should be. Avoiding both is only the floor.

The aim is an artifact with **a concept, its own design language, one hero, and enough craft that someone would screenshot it**, in which every control still works the way people expect.

Written for Claude Artifacts: one self-contained HTML file, opened in a wide panel on a computer, sometimes installed as a desktop app.

## 0. What wins

1. The user's own words.
2. Their brand or design system, if one exists.
3. This skill.

If the user asks for something this skill calls a default (a purple gradient, Inter, the stock look of an operating system), give it to them and record it with an allow comment (section 8).

## 1. Brief: three answers before any code

- **Subject.** What is this about, in the subject's own vocabulary?
- **Job.** What does the viewer do here? Operate, compare, decide, explore, read?
- **Native detail.** One thing only this subject has: its units, instruments, document conventions, jargon. It becomes structure or the hero, never decoration.

If you cannot answer "native detail", you do not know the subject well enough yet. Ask, or read what the user gave you.

Never invent facts to fill a layout: no made-up testimonials, metrics, logos, serial numbers or prices. Use what the user supplied, public facts you are sure of, or sample data labelled as sample.

## 2. Concept: what object is it?

Read `references/concepts.md`. Before any layout, ask: **if this were a thing you could pick up or stand in front of, what would it be?** A focus timer can be numerals that lose weight as the time runs out. A habit tracker can be a sheet of holographic stickers. A colour picker can be the shape of the gamut itself. A daylight page can be the window as the sky at that minute.

- The mapping must be true: write three to five rows, part of the object against part of the job (side is session, reels are progress, flip is next). If you cannot fill the table, it is a costume. Pick another object, or build an honest app shell.
- One object, large, on a quiet surface. Controls live on it or beside it as its natural accessories. No rail and inspector by reflex.
- It answers the hand: drag, turn, scratch, press, flip, each with a keyboard equivalent.
- Real mechanics hand you true detail for free: the sun's elevation, a gamut boundary, time offsets, film thickness.
- **Now, not then.** The question pulls toward the attic: cassettes, typewriters, paper, brass. Nostalgia is a default too. Unless the subject is old or the user asks, answer with something of this decade: type that moves with the data, a field of computed light, glass, foil and stickers, a living form, a tool surface.
- **A different silhouette each time.** Squint: typographic, field, computed shape, organic, circular, blocks. Never the same family twice in a row.

Dense data work (many records to sort, filter or edit) still wants an app shell, and reading wants a page. Do not force an object onto a spreadsheet.

## 3. Form: fits its window, never a document by default

Whether it is one object on a surface or an app with regions, it fills the window: nothing scrolls at 1440 by 900, one thing is drawn very large, the controls work, and it opens in a working state.

Read `references/app-shell.md` and `references/components.md`. No page scroll at desktop size. No scrollbars in toolbars, tab bars, rails or status strips, ever. At most one region scrolls, because its content is a list that grows, and its scrollbar is themed.

## 4. Language: choose one or invent one

Every artifact gets a **named design language with a written grammar**: material, light, geometry, type, colour, motion. Read `references/languages.md`.

- If the user names a language or points at a reference, that is the language. Speak it well and add what only this product has.
- Otherwise invent one from the subject's world: where does this subject live when it is not on a screen? `references/directions.md` gives the dials and axes.
- Name the first palette, font and layout that come to mind, and set them aside. They are everyone's first idea.
- Do not reuse the language of the last artifact you made. Variety across artifacts is part of the job.
- **The operating system is not a design language.** A Mac or Windows app is original in look and native in behaviour. The `deckle-macos` and `deckle-windows` skills cover the behaviour. Copy the stock look of the system's own apps only when the user asks for exactly that.

## 5. Hero and craft

Read `references/craft.md` and `references/motion.md`.

- **One hero** on the stage: drawn in code, driven by real data, large, and moving with weight. If you deleted it, the app would be a form.
- **One material, one light.** Three depths at least. Texture where the material has it.
- **Type with drama.** One element huge, labels small, real units.
- **Detail that is true.** Ticks, scales, legends, key hints, each encoding something real.
- **Quiet chrome, rich moments.** Navigation, borders and labels stay calm so the stage can be loud.

Striking never costs use: body text at 4.5:1, visible labels, every state drawn, everything reachable by keyboard.

### Commit before you code

A sound concept drawn in flat fills and hairlines is still the quiet default. The first draft is where it goes timid, so write these four lines as a comment at the top of the file before any markup, and build to them:

```html
<!-- material: what the hero is made of, and how that shows (grain, gloss, translucency, thickness, edge)
     light:    where it comes from, and what it does when the pointer or the data moves
     bold:     the one decision a cautious designer would cut
     at rest:  what is already moving or lit before anyone touches it -->
```

- **Material is drawn, not named.** "Glass" that is a flat rectangle with a border is not glass. If the hero would look the same as solid fills in a slide deck, it has no material yet.
- **The light answers.** Something on the hero responds to the pointer or to the data as lit matter would: a highlight that travels, a shadow that lengthens, a sheen that turns, a colour that floods.
- **The bold move is large.** It takes a third of the window or more: a colour that covers the stage, a numeral as tall as the window, a surface that tilts, a field computed for every pixel. A small flourish in a corner does not count.
- **It comes from the subject.** If the bold move could be pasted onto a different artifact unchanged, it is decoration. Find the one this subject owns.

### Then subtract

The second way a draft goes wrong is by adding: a side panel with its own heading, a table repeating what the hero shows, a legend explaining it, a paragraph of instructions. Each is reasonable and together they turn a poster into a dashboard. The strongest artifacts are nearly empty.

- **The hero owns the window.** At 1440 by 900 it covers six tenths of the area or more, edge to edge where it can. Not a picture inside a layout: the layout.
- **One strip of everything else.** Controls and read-outs share one thin band or one narrow column, without headings of their own. A second panel is allowed only when the job itself is a list the user edits.
- **Say it once.** A number the hero already shows is not repeated in a table beside it. Pick the one or two figures that matter and make them huge; the rest appear on hover, focus or selection.
- **Do not explain the object.** No legend paragraph, no "how to read this". If it needs explaining, redraw it until it does not. Twelve words of instruction at most, small, at an edge.
- **Count the groups.** Squint at the plan: more than five separate groups of things on screen means cut, merge or move into the hero.
- **The poster test.** Would the full-window screenshot hang on a wall as it is? A poster has one image, one line of large type and a little small print.

## 6. Tokens first

Open the `<style>` with a `:root` block that holds the whole plan:

- named colour tokens by role (`--paper`, `--ink`, `--metal`, `--index`), including material colours for the hero
- a display font token and a body font token, each with a fallback stack
- the language and the layout idea as a short comment

Build everything from those tokens. A raw hex value further down the file is a smell.

## 7. Build inside the artifact's limits

Read `references/artifact-constraints.md` and, for words, `references/copy.md`.

- One file. Markup, style and script together. No image files: draw.
- Both themes, or one theme on purpose. Never one theme by accident.
- `height: 100%` from `html` down, never `100vh`. Grid columns are `minmax(0, 1fr)`.
- Complete at rest: nothing readable waits for a scroll, a click or an animation.
- Stacks without sideways scroll at 390px.
- Browser storage wrapped in `try/catch` and never relied on.

## 8. Three tiers of rules

Full catalogue in `references/tells.md`.

| Tier | Meaning | Can ship with it? |
| --- | --- | --- |
| **Blocker** | Broken for someone: unreadable contrast, no focus state, invented facts, lorem ipsum, phone layout broken, content hidden at rest | No |
| **Default** | A pattern models fall into without choosing it | Only with a stated reason |
| **Polish** | Craft detail | Yes |

To keep a Default on purpose, put the reason in the file:

```html
<!-- deckle-allow: stock-font The client's brand face is Inter -->
```

## 9. Lint

```bash
node scripts/sloplint.mjs path/to/artifact.html
```

Fix every Blocker. For each Default, change it or add an allow comment with a real reason. If you cannot run Node, walk `references/tells.md` by hand.

The linter only finds what is wrong. It cannot tell you the artifact is good. That is step 10.

## 10. Look, hold it to the bar, revise up to three times

```bash
node scripts/shots.mjs path/to/artifact.html out/
```

It writes a 390px and a 1440px screenshot, warns about sideways scroll, and lists anything that scrolls at desktop size. Without Playwright it falls back to Chrome's own headless screenshot. Do not skip the look: a draft nobody looked at ships with overlaps. Look at the desktop one and answer the eight questions in `references/craft.md` ("The bar"): concept, thumbnail, swap, hero, light, zoom, sibling, use.

Then check the screenshot against the four lines you wrote in section 5. Can you see the material, the light and the bold move in a still image at thumbnail size? If the picture reads as flat shapes on a tinted background, the draft went timid: raise it now. And look for collisions: any label that touches or overlaps another mark is a defect.

Then revise and shoot again, up to three passes. On each pass name two things out loud: the weakest region of the screenshot, and the thing you would delete if you had to delete one. Strengthen the first, delete the second. Stop when the poster test passes or after the third pass. A first draft is never the one to publish.

Tell the user the direction in one plain sentence. No hex codes or font names unless they ask.

## Redesigning an existing artifact

Read `references/passes.md`. In short:

1. **Audit first.** Run the linter, list every tell and where it lives. Fix nothing yet.
2. **Verdict.** Sound, patchy or generic. If it is already sound, say so and offer small refinements.
3. **Propose the direction** in four lines (character, world, colour moments, signature detail) and let the user steer before you edit.
4. **Fix in ordered passes:** structure, spacing, type, colour, copy, icons and imagery, details, motion.
5. **Report as a redline:** what changed and why. Keep content and behaviour.
