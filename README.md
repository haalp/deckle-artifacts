# deckle-artifacts

Anti-AI-slop design skills for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. Or the quiet version: a tidy centred document where an app should be. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Brief.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Form.** A desktop app that fits its window: nothing scrolls at 1440 by 900 and there are no scrollbars in the chrome.
3. **Language.** Every artifact gets a named design language with a written grammar: material, light, geometry, type, colour, motion. The user's choice wins; otherwise it is invented from the subject's world. The first idea is set aside, and the previous artifact's language is not reused.
4. **Hero and craft.** One hero on the stage, drawn in code, driven by real data, moving with weight. One material, one light, type with drama, detail that is true.
5. **Tokens first.** The plan is written as a `:root` block; everything is built from it.
6. **Lint.** `sloplint.mjs` reports each finding with its line, measures body-text contrast and flags default scrollbars. Zero dependencies.
7. **Look and revise once.** `shots.mjs` renders at 1440 by 900 and at phone width and lists anything that scrolls. Claude holds the render to a seven-question bar (thumbnail, swap, hero, light, zoom, sibling, use) and makes one revision.

## Proof

Seven artifacts Claude built by following this skill, in seven different design languages. Each is a desktop app that fills the window with nothing scrolling at 1440 by 900, opens in a working state, has one hero drawn in code, moves in a way taken from its subject, and is a single HTML file in `examples/`. Open them and use them.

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

### Type Specimen Desk
*Language: Swiss.* A proofing desk for six display typefaces. The metric lines are measured from each font in the browser; the size waterfall and the proof word are type-foundry conventions.

[![Type Specimen Desk](docs/screenshots/type-specimen-desk.png)](examples/type-specimen-desk.html)

### Step Sequencer
*Language: hardware panel.* A sixteen-step drum machine that plays. Backlit pads, an LCD tempo window, the bar counted "1 e & a" above the pads, four synthesised voices with mutes, and the pattern written out as drum tab.

[![Step Sequencer](docs/screenshots/step-sequencer.png)](examples/step-sequencer.html)

### Contrast Meter
*Language: soft modern.* The two colours own the largest tile as a specimen "Aa". Beside it a light-meter needle on a log dial reads the WCAG ratio, on a damped spring, with the pass bands drawn on the scale.

[![Contrast Meter](docs/screenshots/contrast-meter.png)](examples/contrast-meter.html)

| App | Language | Hero | Signature motion |
| --- | --- | --- | --- |
| Kiln Log | Lit instrument | The glow through the spy hole | Choosing a firing runs it: the display counts up, the room warms, the cones slump |
| Crate Counter | Neo-brutalism | The pulled record and its price | The record slides out of its sleeve and turns |
| Focal Depth Scale | Optical bench | A lens barrel with its engraved scales | Rings turn with mass; the blades close together |
| Rename Proof | Print proof | The marked-up proof sheet | Pencil marks are drawn across each name |
| Type Specimen Desk | Swiss | One word with its metric lines | The lines are ruled across the sheet again |
| Step Sequencer | Hardware panel | The 4 by 16 pad grid | Pads light in step, on the beat |
| Contrast Meter | Soft modern | A specimen "Aa" and a meter needle | The needle overshoots and settles |

What this shows and what it does not:

- Every screenshot is the file in `examples/`, rendered in headless Chrome at 1440 by 900. Nothing is mocked up in a design tool.
- All seven pass the linter with no blockers and no defaults. At 1440 by 900 none has a scrolling region; at 390px none scrolls sideways. `npm test` runs the linter.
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
  references/app-shell.md          the default form: a desktop app that fills the window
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
examples/                          seven app artifacts that pass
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
