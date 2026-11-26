# deckle-artifacts

Anti-AI-slop design skill for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Pre-flight.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Direction.** Three dials (expression, density, motion) and five axes (structure, type voice, colour source, density, signature move), each answered from the subject's world. The first idea that comes to mind is set aside on purpose.
3. **Tokens first.** The plan is written as a `:root` block; everything else is built from it.
4. **Artifact constraints.** One file, both themes, sized to content, complete at rest, readable at 400px.
5. **Lint.** `sloplint.mjs` checks the file and reports each finding with its line. It measures body-text contrast in both palettes. Zero dependencies.
6. **One look.** `shots.mjs` renders the page at phone and desktop width and warns about sideways scroll.

## Proof

Four artifacts Claude built by following this skill, on four unrelated subjects. None of them shares a typeface, a palette or a layout with another, and each is organised the way its own field organises information.

| | |
| --- | --- |
| [![ISO paper sizes](docs/screenshots/iso-paper-sizes-desktop.png)](examples/iso-paper-sizes.html) | [![Morse timing tape](docs/screenshots/morse-timing-tape-desktop.png)](examples/morse-timing-tape.html) |
| [![Baker's percentage](docs/screenshots/bakers-percentage-desktop.png)](examples/bakers-percentage.html) | [![Resistor colour code](docs/screenshots/resistor-colour-code-desktop.png)](examples/resistor-colour-code.html) |

| Artifact | Structure | Colour taken from | Signature move |
| --- | --- | --- | --- |
| ISO paper sizes | Spec sheet | Drafting paper, ink, registration red | An A0 sheet halved to scale, down to A6 |
| Morse timing tape | Form with a tape | Aerogramme paper, navy ink, postmark orange | The message drawn to true timing, one ruled tick per dot |
| Baker's percentage | Ledger | A bakery slate, chalk, wheat | A bar drawn to the dough's real weight shares |
| Resistor colour code | Datasheet | Plain datasheet; the only strong colour is the bands | The part drawn large, read like the real one |

At 390px wide:

![The four examples at phone width](docs/screenshots/phones.png)

Dark theme, for the three that support both (the baker's slate is single-theme on purpose):

| | | |
| --- | --- | --- |
| ![](docs/screenshots/iso-paper-sizes-desktop-dark.png) | ![](docs/screenshots/morse-timing-tape-desktop-dark.png) | ![](docs/screenshots/resistor-colour-code-desktop-dark.png) |

What this shows and what it does not:

- Every screenshot is the file in `examples/`, rendered in headless Chrome at 1280px and 390px. Open the HTML files to check them yourself.
- All four pass the linter with zero findings. `npm test` runs it.
- The phone-width check caught a real bug while these were being made: two of the four scrolled sideways, because a `1fr` grid column grew to fit a wide child. The fix became a rule in `references/artifact-constraints.md`.
- Claude chose the subjects and built the pages in one session. This is a demonstration, not a controlled comparison: there is no same-prompt run without the skill here. If you make one, a pull request is welcome.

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

Screenshots at 390px and 1280px (needs `playwright` and Chrome):

```bash
node skills/deckle/scripts/shots.mjs my-artifact.html out/
```

## Layout

```
skills/deckle/
  SKILL.md                         the workflow
  references/directions.md         five axes for deriving a direction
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
