# deckle-artifacts

Anti-AI-slop design skills for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. Or the quiet version: a tidy document, or a correct but anonymous panel app, where something with an idea should be. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Brief.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Concept.** If this were one thing and not a set of panels, what would it be? A timer can be numerals that thin as the time runs out, a habit tracker a sheet of holographic stickers, a colour picker the shape of the gamut. The mapping from its parts to the job has to be true, or it is a costume. It defaults to this decade, not to the attic, and to a different silhouette each time.
3. **Form.** It fits its window: nothing scrolls at 1440 by 900 and there are no scrollbars in the chrome.
4. **Language.** Every artifact gets a named design language with a written grammar: material, light, geometry, type, colour, motion. The user's choice wins; otherwise it is invented from the subject's world. The first idea is set aside, and the previous artifact's language is not reused.
5. **Hero and craft.** One hero on the stage, drawn in code, driven by real data, moving with weight. One material, one light, type with drama, detail that is true.
6. **Tokens first.** The plan is written as a `:root` block; everything is built from it.
7. **Lint.** `sloplint.mjs` reports each finding with its line, measures body-text contrast and flags default scrollbars. Zero dependencies.
8. **Look and revise, up to three times.** `shots.mjs` renders at 1440 by 900 and at phone width and lists anything that scrolls. Claude holds the render to an eight-question bar (concept, thumbnail, swap, hero, light, zoom, sibling, use) and a poster test, strengthens the weakest region and deletes one thing on each pass.

## Proof

Seven artifacts Claude built by following this skill. No two share a concept, a material, a typeface or a silhouette. Each fills the window with nothing scrolling at 1440 by 900, opens in a working state, is drawn entirely in code with no image files, and is a single HTML file in `examples/`. Open them and use them.

### Paper Orchard
*Today's list as a pop-up orchard you can turn by hand.* A real 3D model made of flat cut card: trees are two sheets slotted at right angles, a task is a sapling, and finishing it makes the tree blossom and throws confetti into the model's own space. A shallow lens keeps the middle sharp. No library, no image files, no canvas: CSS 3D transforms and SVG drawn in code.

[![Paper Orchard](docs/screenshots/paper-orchard.png)](examples/paper-orchard.html)

### Thin Time
*A focus timer made of type.* The numerals lose weight as the session runs out, fat at the start and a hairline at the end, and a slab of colour crosses the window to cover what is gone. The digit that just changed is pinched and springs back. Drag across the time to move it.

[![Thin Time](docs/screenshots/thin-time.png)](examples/thin-time.html)

### Sticker Month
*A habit tracker that is a sticker sheet.* This month's real calendar; do the thing, stick a holographic sticker on today. The pointer is the lamp: moving it runs the foil on every sticker and leans the sheet toward it. Remembered on the device.

[![Sticker Month](docs/screenshots/sticker-month.png)](examples/sticker-month.html)

### Gamut
*A colour picker that shows the shape of what is possible.* For the hue you choose, the stage is the slice of OKLCH an sRGB screen can show, tested pixel by pixel; outside the shape the colour does not exist on this display. Pick inside it, read contrast, copy an eleven-step scale as CSS variables.

[![Gamut](docs/screenshots/gamut.png)](examples/gamut.html)

### Daylight
*The window as the sky over a city.* The colour of the whole screen is computed from how high the sun is at the minute you choose; the curve is the sun's path today. Sunrise, solar noon, sunset and day length come from the solar position equations, and the sun travels its curve when you change the time or the city.

[![Daylight](docs/screenshots/daylight.png)](examples/daylight.html)

### Soap Film
*An explainer that is the specimen.* Every pixel's colour is computed from the film's thickness by the interference of two reflections, so the bands, the black film at the top and the pale pastels at the bottom are physics, not artwork. It flows, drains and bursts.

[![Soap Film](docs/screenshots/soap-film.png)](examples/soap-film.html)

### Crate Counter
*The till of a second-hand record shop.* Neo-brutalist blocks, grades as stickers, and a sleeve drawn from the catalogue number with the record sliding out of it.

[![Crate Counter](docs/screenshots/crate-counter.png)](examples/crate-counter.html)

| Artifact | Kind | Concept | Silhouette | Signature motion |
| --- | --- | --- | --- | --- |
| Thin Time | Timer | Type that thins with time | Typographic | Weight follows the clock; a digit is pinched on each tick |
| Sticker Month | Habit tracker | A sticker sheet | Organic | Foil runs with the pointer; a sticker slaps on |
| Gamut | Colour tool | The shape of the possible | Computed shape | The shape re-forms as the hue turns |
| Daylight | Daylight planner | The window is the sky | Field | The sun travels its curve; the sky follows |
| Soap Film | Explainer | The specimen itself | Circular | The film flows, drains and bursts |
| Crate Counter | Inventory | A shop till | Blocks | The record slides out of its sleeve |

### Analog languages, when they are asked for

The skill treats nostalgia as a default, not as a virtue: by habit it reaches for this decade. When the user asks for an analog object, or the subject is itself from that world, it can do those too. Seven more in `examples/analog/`:

| | | |
| --- | --- | --- |
| [![Side A](docs/screenshots/analog/side-a.png)](examples/analog/side-a.html) A focus timer as a cassette | [![Meeting Wheel](docs/screenshots/analog/meeting-wheel.png)](examples/analog/meeting-wheel.html) A meeting planner as a paper wheel | [![Supper Invitation](docs/screenshots/analog/supper-invitation.png)](examples/analog/supper-invitation.html) An invitation you scratch |
| [![Focal](docs/screenshots/analog/focal.png)](examples/analog/focal.html) A depth-of-field scale as a lens | [![Kiln Log](docs/screenshots/analog/kiln-log.png)](examples/analog/kiln-log.html) A firing planner as a kiln controller | [![Rename Proof](docs/screenshots/analog/rename-proof.png)](examples/analog/rename-proof.html) A batch renamer as a printer's proof |
| [![Step Sequencer](docs/screenshots/analog/step-sequencer.png)](examples/analog/step-sequencer.html) A drum machine | | |

What this shows and what it does not:

- Every screenshot is the file in `examples/`, rendered in headless Chrome at 1440 by 900. Nothing is mocked up in a design tool.
- All thirteen pass the linter. Three of the analog ones keep a pattern the linter flags, each with its reason written in the file. At 1440 by 900 none has a scrolling region; at 390px none scrolls sideways. `npm test` runs the linter.
- Motion does not show in a screenshot. Open the files.
- Sample data is labelled as sample inside each app.
- Claude chose the subjects and built the apps in one session. This is a demonstration, not a controlled comparison: there is no same-prompt run without the skill here. If you make one, a pull request is welcome.

## Same prompt, with and without

Four ordinary prompts, each run twice by the same model (Claude Fable 5.2) on the same day, in two fresh contexts that had never seen this repository. The left run got the prompt alone. The right run got the same prompt plus one instruction: read `skills/deckle/SKILL.md` and follow it. Each picture is that run's single attempt. Nothing was picked from several tries or edited afterwards, flaws included. Screenshots are 1440 by 900, straight after load.

This is the third round for the right-hand column. Round one came out original but flat, so we added the "commit before you code" step. Round two was bolder but crowded, so we added "then subtract" and up to three look-and-revise passes. Each round ran the same four prompts in new contexts, and the earlier rounds are kept, untouched, in [docs/comparison](docs/comparison/README.md#earlier-rounds).

| Prompt | Prompt alone | With deckle |
| --- | --- | --- |
| *Build a tip calculator that splits the bill between friends.* | [![Tip calculator, prompt alone](docs/comparison/screenshots/tip-plain.png)](docs/comparison/plain/tip.html) | [![Tip calculator, with deckle](docs/comparison/screenshots/tip-deckle.png)](docs/comparison/deckle/tip.html) |
| *Make a personal monthly budget dashboard with sample data.* | [![Budget dashboard, prompt alone](docs/comparison/screenshots/budget-plain.png)](docs/comparison/plain/budget.html) | [![Budget dashboard, with deckle](docs/comparison/screenshots/budget-deckle.png)](docs/comparison/deckle/budget.html) |
| *Make a flashcard app for learning hiragana.* | [![Hiragana flashcards, prompt alone](docs/comparison/screenshots/hiragana-plain.png)](docs/comparison/plain/hiragana.html) | [![Hiragana flashcards, with deckle](docs/comparison/screenshots/hiragana-deckle.png)](docs/comparison/deckle/hiragana.html) |
| *Build a 7-day weather forecast widget with sample data.* | [![Weather forecast, prompt alone](docs/comparison/screenshots/weather-plain.png)](docs/comparison/plain/weather.html) | [![Weather forecast, with deckle](docs/comparison/screenshots/weather-deckle.png)](docs/comparison/deckle/weather.html) |

What changed, measured on the eight files:

| | Prompt alone | With deckle |
| --- | --- | --- |
| Passes `sloplint.mjs` | 0 of 4 | 4 of 4 |
| Fits 1440 by 900 without page scroll | 2 of 4 | 4 of 4 |
| No sideways scroll at 390 wide | 3 of 4 | 4 of 4 |
| Layout | a centred card or column in all 4 | the full window in all 4 |
| Opens with something to look at | 3 of 4 (the tip calculator opens at $0.00) | 4 of 4 |

Read it fairly. The plain runs are competent, and one of them (the receipt) has an idea of its own. The linter is this repository's own, so the first row partly measures agreement with our rules. Four prompts and one run each is a demonstration, not a benchmark. The deckle runs took four and a half to seven minutes each against one to three. Changing the skill between rounds and rerunning is tuning against these four prompts, so treat the right-hand column as what the skill can do, not as a held-out test. The exact prompts, the per-file lint output and the method are in [docs/comparison](docs/comparison/README.md).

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

**The operating system decides how an app behaves. Deckle decides how it looks.** The platform skills are about function, not appearance: shortcuts and how they are written, button order and capitalisation, where settings live, snapping and touch on Windows, contrast themes, file-name rules, the menu bar and the tray. The look stays original; copying the stock appearance of the system's own apps is treated as one more default. Focal and Rename Proof in `examples/analog/` are the examples.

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
examples/                          seven artifacts that pass
examples/analog/                   seven more, in analog languages
docs/screenshots/                  the renders shown above
docs/comparison/                   the same four prompts with and without the skill, as run (three rounds)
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
