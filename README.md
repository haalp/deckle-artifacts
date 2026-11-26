# deckle-artifacts

Anti-AI-slop design skill for Claude Artifacts.

A deckle is the rough, uneven edge of handmade paper: the sign that a sheet did not come off a machine.

Artifacts tend to come out looking the same: a purple gradient, Inter, emoji in the headings, a centered hero, three rounded cards. This skill makes Claude derive each artifact's design from its subject, build it inside the limits an artifact actually has, and lint the finished file before it ships.

## What it does

1. **Pre-flight.** Three answers before any code: the subject, the viewer's job, and one detail only this subject has.
2. **Direction.** Five axes (structure, type voice, colour source, density, signature move), each answered from the subject's world. The first idea that comes to mind is set aside on purpose.
3. **Tokens first.** The plan is written as a `:root` block; everything else is built from it.
4. **Artifact constraints.** One file, both themes, sized to content, complete at rest, readable at 400px.
5. **Lint.** `sloplint.mjs` checks the file. Zero dependencies.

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
  BLOCKER  placeholder-text     Filler text found. Use real content.
  BLOCKER  focus-removed        outline removed with no :focus-visible style.
  DEFAULT  stock-font           Leading typeface is a stock pick: inter.
  DEFAULT  stock-purple         Stock purple/indigo palette (#667eea, #764ba2).
  ...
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
examples/iso-paper-sizes.html      an artifact that passes
test/                              slop fixture and smoke test
```

## Develop

```bash
npm test
```

The test checks that the slop fixture fails and the example passes.

## Limits

The linter is static and pattern-based. It cannot measure contrast, see a broken phone layout, or tell an invented testimonial from a real one. Those are listed in `references/tells.md` as checks to make by eye.

## Inspired by

- [Hallmark](https://github.com/Nutlope/hallmark) by Nutlope, for the idea of tiered rules backed by a linter
- [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), for the audit-first redesign flow, ordered passes and the colour budget
- Anthropic's `frontend-design` skill

## Licence

MIT.
