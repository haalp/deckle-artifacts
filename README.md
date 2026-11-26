# deckle-artifacts

Anti-AI-slop design skill for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. Or the quiet version: a tidy centred document where an app should be. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Pre-flight.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Form.** A desktop app that fills the window, not a centred document, unless the request is for something to read.
3. **Direction.** Three dials (expression, density, motion) and five axes (structure, type voice, colour source, density, signature move), each answered from the subject's world. The first idea that comes to mind is set aside on purpose.
4. **Tokens first.** The plan is written as a `:root` block; everything else is built from it.
5. **Artifact constraints.** One file, both themes (or one on purpose), complete at rest, no sideways scroll at phone width.
6. **Lint.** `sloplint.mjs` checks the file and reports each finding with its line. It measures body-text contrast in both palettes. Zero dependencies.
7. **One look.** `shots.mjs` renders the page at 1440 by 900 and at phone width and warns about sideways scroll.

## Proof

Four artifacts Claude built by following this skill. Each is a desktop app that fills the window, opens in a working state, and takes its look from its own subject. All four are single HTML files in `examples/`; open them and use them.

### Kiln Log
A firing planner for a pottery kiln. The temperature is a seven-segment display like the one on a kiln controller, the curve is the schedule, and the three witness cones bend as the firing reaches temperature.

[![Kiln Log](docs/screenshots/kiln-log.png)](examples/kiln-log.html)

### Crate Counter
The till of a second-hand record shop. Filters, search, Goldmine grades as stickers, and a sleeve drawn from the catalogue number.

[![Crate Counter](docs/screenshots/crate-counter.png)](examples/crate-counter.html)

### Type Specimen Desk
A proofing desk for six display typefaces. The metric lines are measured from each font in the browser; the size waterfall and the proof word are type-foundry conventions.

[![Type Specimen Desk](docs/screenshots/type-specimen-desk.png)](examples/type-specimen-desk.html)

The same app in the dark theme:

![Type Specimen Desk, dark](docs/screenshots/type-specimen-desk-dark.png)

### Step Sequencer
A sixteen-step drum machine that plays. Four synthesised voices, steps grouped in beats, the pattern written out as drum tab.

[![Step Sequencer](docs/screenshots/step-sequencer.png)](examples/step-sequencer.html)

| App | Shell | Look taken from | The large thing on the stage |
| --- | --- | --- | --- |
| Kiln Log | Rail, stage, inspector | A kiln controller next to a glowing spy hole | Seven-segment temperature |
| Crate Counter | Rail, list, detail | Price stickers on a shop counter | The pulled record and its price |
| Type Specimen Desk | Rail, stage, inspector, strip | A printer's ruled forme | One word with its metric lines |
| Step Sequencer | Strip, stage | A painted hardware front panel | The 4 by 16 key grid |

What this shows and what it does not:

- Every screenshot is the file in `examples/`, rendered in headless Chrome at 1440 by 900. Nothing is mocked up in a design tool.
- All four pass the linter with no blockers and no defaults, and none scrolls sideways at 390px. `npm test` runs the linter.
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

## Install

**Claude (web, desktop, mobile):** zip the `skills/deckle` folder and add it as a custom skill.

**Claude Code:**

```bash
git clone https://github.com/haalp/deckle-artifacts
cp -r deckle-artifacts/skills/deckle ~/.claude/skills/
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
  references/app-shell.md          the default form: a desktop app that fills the window
  references/directions.md         dials and five axes for deriving a direction
  references/tells.md              the rule catalogue, by tier
  references/artifact-constraints.md   themes, frame, state, naming
  references/copy.md               words on the page
  references/passes.md             audit, verdict and ordered passes for redesigns
  scripts/sloplint.mjs             the linter
  scripts/shots.mjs                phone and desktop screenshots
examples/                          four artifacts that pass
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
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), for the audit-first redesign flow, ordered passes and the colour budget
- Anthropic's `frontend-design` skill

## Licence

MIT.
