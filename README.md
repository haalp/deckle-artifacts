# deckle-artifacts

Anti-AI-slop design skills for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. Or the quiet version: a tidy document, or a correct but anonymous panel app, where something with an idea should be. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Brief.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Concept.** If this were a thing you could pick up, what would it be? A timer can be a cassette, a planner a paper wheel, an invitation a card you scratch. The mapping from the object's parts to the job has to be true, or it is a costume.
3. **Form.** It fits its window: nothing scrolls at 1440 by 900 and there are no scrollbars in the chrome.
4. **Language.** Every artifact gets a named design language with a written grammar: material, light, geometry, type, colour, motion. The user's choice wins; otherwise it is invented from the subject's world. The first idea is set aside, and the previous artifact's language is not reused.
5. **Hero and craft.** One hero on the stage, drawn in code, driven by real data, moving with weight. One material, one light, type with drama, detail that is true.
6. **Tokens first.** The plan is written as a `:root` block; everything is built from it.
7. **Lint.** `sloplint.mjs` reports each finding with its line, measures body-text contrast and flags default scrollbars. Zero dependencies.
8. **Look and revise once.** `shots.mjs` renders at 1440 by 900 and at phone width and lists anything that scrolls. Claude holds the render to an eight-question bar (concept, thumbnail, swap, hero, light, zoom, sibling, use) and makes one revision.

## Proof

Nine artifacts Claude built by following this skill: an explainer, two planners, a timer, an invitation, an inventory, a calculator, a utility and an instrument. No two share a concept, a material or a typeface. Each fills the window with nothing scrolling at 1440 by 900, opens in a working state, is drawn entirely in code with no image files, moves in a way taken from its subject, and is a single HTML file in `examples/`. Open them and use them.

### Soap Film
*An explainer that is the specimen.* A bubble wand held up in front of a museum plate; the film is the only colour on the page. Every pixel's colour is computed from the film's thickness by the interference of two reflections, so the bands, the black film at the top and the washed-out pastels at the bottom are physics, not artwork. The captions follow the bands down as it drains. Move over it to measure it and to blow on it; let it drain and it bursts.

[![Soap Film](docs/screenshots/soap-film.png)](examples/soap-film.html)

### Meeting Wheel
*A meeting planner that is a paper wheel chart.* Each ring is a city's day, turned by its time difference, so one arm through the centre reads the same instant everywhere. Two inks on card: blue for sleep, pink for work, halftone for the rest, with the pink a little out of register. It starts on your own time zone and uses today's offsets, daylight saving and half-hour zones included.

[![Meeting Wheel](docs/screenshots/meeting-wheel.png)](examples/meeting-wheel.html)

### Side A
*A focus timer that is a cassette.* One side is one session; when it runs out you flip the tape. Drawn to scale, with real mechanics: tape at 4.76 cm a second, each pack's radius from the tape on it, reels that speed up as they empty, a counter that counts turns of the take-up reel, and a gauge in the window where the edge of the pack points at the minutes left. Write the task on the label.

[![Side A](docs/screenshots/side-a.png)](examples/side-a.html)

### Supper Invitation
*An invitation you have to scratch.* Handmade indigo paper with a deckle edge, a title in gold foil that catches the pointer, and the details under three discs of scratch-off gold that shed flakes as you rub. The reply is a second slip that you rubber-stamp; it writes the email for you and sends nothing by itself.

[![Supper Invitation](docs/screenshots/supper-invitation.png)](examples/supper-invitation.html)

### Kiln Log
*Language: lit instrument.* A firing planner for a pottery kiln. The whole stage is lit by the kiln: the spy hole shows the colour a potter would see at that temperature, from no glow through cherry red to pale yellow, and the room warms with it. Seven-segment temperature, the schedule as a curve, three witness cones that slump.

[![Kiln Log](docs/screenshots/kiln-log.png)](examples/kiln-log.html)

### Crate Counter
*Language: neo-brutalism.* The till of a second-hand record shop. Filters, search, Goldmine grades as stickers, and a sleeve drawn from the catalogue number with the record sliding out of it.

[![Crate Counter](docs/screenshots/crate-counter.png)](examples/crate-counter.html)

### Focal Depth Scale
*Language: optical bench. Behaviour: Mac.* The hero is a lens barrel. Its distance ring, engraved in metres and feet, slides under a fixed depth-of-field scale with a colour-coded pair of marks for each stop, exactly as on a real lens: what sits between the pair is sharp. Nine iris blades stop down, and a row of targets blurs by each one's real blur disc. Drag, scroll or use the arrow keys on either ring; Option gives fine steps on a Mac and Alt on Windows.

[![Focal Depth Scale](docs/screenshots/focal.png)](examples/focal.html)

### Rename Proof
*Language: print proof. Behaviour: Windows.* A batch renamer shown as a proof sheet on a pressroom desk. Each rename is a correction on the old name, struck in red and added in blue, with clashes marked in yellow. It applies the file system's own rules: capitals do not tell two names apart, some characters and names are refused. Sentence case, primary button first, `Ctrl+Enter` to copy, 40px targets, contrast themes.

[![Rename Proof](docs/screenshots/rename-proof.png)](examples/rename-proof.html)

### Step Sequencer
*Language: hardware panel.* A sixteen-step drum machine that plays. Backlit pads, an LCD tempo window, the bar counted "1 e & a" above the pads, four synthesised voices with mutes, and the pattern written out as drum tab.

[![Step Sequencer](docs/screenshots/step-sequencer.png)](examples/step-sequencer.html)

| Artifact | Kind | Concept | Material | Signature motion |
| --- | --- | --- | --- | --- |
| Soap Film | Explainer | A bubble wand held up to a museum plate | Paper, ink, a computed film | The film flows, drains and bursts |
| Meeting Wheel | Planner | A paper wheel chart | Risograph on stacked card | The arm swings to detents; a ring turns to its offset |
| Side A | Timer | A cassette | Smoked plastic, paper label, oxide tape | Reels turn at their true speeds; the counter rolls |
| Supper Invitation | Invitation | A card you scratch | Handmade paper, gold foil, stamp ink | Gold flakes fall; the stamp lands |
| Kiln Log | Planner | A kiln controller | Lit display, heat | The room warms as the firing runs |
| Crate Counter | Inventory | A shop till | Stickers on a counter | The record slides out of its sleeve |
| Focal Depth Scale | Calculator | A lens | Machined metal, coated glass | Rings turn with mass; blades close |
| Rename Proof | Utility | A printer's proof | Paper and pencil | Pencil marks are drawn across each name |
| Step Sequencer | Instrument | A drum machine | Painted metal, rubber pads | Pads light in step |

What this shows and what it does not:

- Every screenshot is the file in `examples/`, rendered in headless Chrome at 1440 by 900. Nothing is mocked up in a design tool.
- All nine pass the linter. Three keep a pattern the linter flags, each with its reason written in the file (engraved capitals, a proof's running head, gold foil lettering). At 1440 by 900 none has a scrolling region; at 390px none scrolls sideways. `npm test` runs the linter.
- Motion does not show in a screenshot. Open the files.
- Sample data is labelled as sample inside each app.
- Claude chose the subjects and built the apps in one session. This is a demonstration, not a controlled comparison: there is no same-prompt run without the skill here. If you make one, a pull request is welcome.

## Redesigning an existing artifact

1. **Audit** every tell and where it lives, before any edit.
2. **Verdict:** sound, patchy or generic. A page that is already sound gets small refinements, not a redesign.
3. **Direction** proposed in four lines (character, world, colour moments, signature detail) so you can steer.
4. **Ordered passes:** structure, spacing, type, colour, copy, icons and imagery, details, motion.
5. **Redline report:** what changed and why.

## Rule tiers

| Tier | Meaning | Ships? |
| --- | --- | --- |
| Blocker | Broken for someone: no focus state, lorem ipsum, hidden content, unguarded storage | No |
| Default | A pattern picked without choosing: stock fonts, stock purple, emoji markers, `100vh` hero | Only with a written reason |
| Polish | Craft detail | Yes |

A Default can be kept on purpose with a comment in the file:

```html
<!-- deckle-allow: stock-font The client's brand face is Inter -->
```

## Three skills

| Skill | Use it for |
| --- | --- |
| `deckle` | The core. Any artifact, in any design language |
| `deckle-macos` | An artifact that behaves like a proper Mac app, and installing one as a Mac app |
| `deckle-windows` | The same for Windows |

**The operating system decides how an app behaves. Deckle decides how it looks.** The platform skills are about function, not appearance: shortcuts and how they are written, button order and capitalisation, where settings live, snapping and touch on Windows, contrast themes, file-name rules, the menu bar and the tray. The look stays original; copying the stock appearance of the system's own apps is treated as one more default. Focal and Rename Proof above are the examples.

When the session offers it, an artifact can be installed from the Claude desktop app as a real app with its own window. The platform skills tell Claude to read that capability's documentation at run time and not to write its API from memory.

## Install

**Claude (web, desktop, mobile):** zip the `skills/deckle` folder and add it as a custom skill.

**Claude Code:**

```bash
git clone https://github.com/haalp/deckle-artifacts
cp -r deckle-artifacts/skills/deckle* ~/.claude/skills/
```

**skills CLI:**

```bash
npx skills add haalp/deckle-artifacts
```

## Lint a file yourself

```bash
node skills/deckle/scripts/sloplint.mjs my-artifact.html
node skills/deckle/scripts/sloplint.mjs my-artifact.html --json
```

Exit code is 1 when the file has a Blocker or a Default without an allow comment. Needs Node 18 or later.

```
test/fixtures/slop.html
  BLOCKER  :16   placeholder-text   Filler text found. Use real content.
  BLOCKER  :10   focus-removed      outline removed with no :focus-visible style.
  DEFAULT  :7    stock-font         Leading typeface is a stock pick: inter.
  DEFAULT  :7    stock-purple       Stock purple/indigo palette (#667eea, #764ba2).
  ...
  8 blocker, 10 default, 2 polish: FAIL
```

Screenshots at 390px and 1440px (needs `playwright` and Chrome):

```bash
node skills/deckle/scripts/shots.mjs my-artifact.html out/
```

## Layout

```
skills/deckle/
  SKILL.md                         the workflow
  references/concepts.md           what object is it? true mappings, unusual materials
  references/app-shell.md          regions, for work that is many things at once
  references/languages.md          writing a grammar, an atlas of fifteen languages, platform note
  references/craft.md              hero, material and light, drawing in code, the seven-question bar
  references/components.md         what each component needs to work; fit, do not scroll
  references/motion.md             motion taken from the subject
  references/directions.md         dials and five axes for deriving a direction
  references/tells.md              the rule catalogue, by tier
  references/artifact-constraints.md   themes, frame, state, naming
  references/copy.md               words on the page
  references/passes.md             audit, verdict and ordered passes for redesigns
  scripts/sloplint.mjs             the linter
  scripts/shots.mjs                phone and desktop screenshots
skills/deckle-macos/SKILL.md       Mac behaviour with an original look; installing as an app
skills/deckle-windows/SKILL.md     Windows behaviour with an original look; installing as an app
examples/                          nine artifacts that pass
docs/screenshots/                  the renders shown above
test/                              slop fixture and smoke test
```

## Develop

```bash
npm test
```

The test checks that the slop fixture fails and every example passes.

## Limits

The linter is static and pattern-based. It measures contrast only for body text, cannot see a broken phone layout (use `shots.mjs` for that), or tell an invented testimonial from a real one. Those are listed in `references/tells.md` as checks to make by eye.

## Inspired by

- [Hallmark](https://github.com/Nutlope/hallmark) by Nutlope, for the idea of tiered rules backed by a linter
- [Impeccable](https://impeccable.style) by Paul Bakaus, for steering words, findings that name their location, the contrast check, and several entries in the tells catalogue (side stripes, nested cards, icon tiles, pulsing dots)
- [Taste Skill](https://github.com/leonxlnx/taste-skill) by Leonxlnx, for adjustable dials and checking the render at several widths
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), for the audit-first redesign flow, ordered passes, the colour budget, scope modes, and the two principles "quiet chrome, rich moments" and "clean is not finished"
- [EasyUI](https://easyui.site) and [ElevenLabs UI](https://ui.elevenlabs.io), looked at as references for the soft modern language and for components as small physical objects. No code or artwork is taken from either
- Anthropic's `frontend-design` skill

## Licence

MIT.
