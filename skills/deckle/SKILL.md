---
name: deckle
description: Use before building or restyling any Claude Artifact that people will look at (HTML page, dashboard, tool, explainer, landing page, mini app). Stops the generic AI look (stock purple gradients, Inter everywhere, emoji headings, identical rounded cards, centered hero) by deriving the design from the subject, then linting the finished file. Triggers on "artifact", "make a page", "build a dashboard", "landing page", "make it look good", "this looks AI-generated", "less generic", "redesign this artifact".
---

# Deckle

An artifact looks generated when every choice in it was the first one available. This skill replaces first choices with chosen ones, and then checks the file.

It is written for Claude Artifacts: one self-contained HTML file, rendered in a frame, in the viewer's light or dark theme, often opened on a phone.

## 0. What wins

1. The user's own words.
2. Their brand or design system, if one exists.
3. This skill.

If the user asks for something this skill calls a default (a purple gradient, Inter, centered everything), give it to them. Record it with an allow comment (section 5) so the linter knows it was a decision.

## 1. Pre-flight: three answers before any code

Write these down in your reasoning. Do not start markup without them.

- **Subject.** What is this page about, in the subject's own vocabulary?
- **Job.** What does the viewer do here? Scan, compare, decide, operate, read once, return daily?
- **Native detail.** One thing only this subject has: its units, its document conventions, its instruments, its jargon. This becomes content or structure, never decoration.

If you cannot answer "native detail", you do not know the subject well enough yet. Ask, or read the material the user gave you.

Never invent facts to fill a layout: no made-up testimonials, metrics, logos, team members or prices. Use what the user supplied, real public facts you are sure of, or sample data labelled as sample.

## 2. Form: an app, not a page

An artifact opens in a wide panel on a computer. Unless the request is for something to read, build a **desktop app that fills the window**: regions that scroll on their own, one thing drawn very large on the stage, controls that work, opened in a working state. Design at 1440 by 900 and make sure it stacks at phone width.

Read `references/app-shell.md` and `references/components.md`. An app fits its window: no page scroll at desktop size, no scrollbars in its chrome, and any region that must scroll has a scrollbar themed from the tokens. A centred column of headings, paragraphs and tables is the right form for a memo. For a tool it is the quiet version of generic.

## 3. Direction: derive it, do not pick it

If the user names a design language (macOS, Windows 11, brutalist, soft modern, terminal, or a reference they point at), that language is the chrome. Read `references/languages.md`: state its grammar, name its cliché, then add one signature from the subject. For a native Mac or Windows app, the `deckle-macos` and `deckle-windows` skills add the platform's manners.

Read `references/directions.md`. It gives five axes (structure, type voice, colour source, density, signature move) and the procedure:

0. Set the three dials (Expression, Density, Motion, each 1 to 5) from the kind of request. When the user says "bolder", "quieter" or "denser", move one dial one step.
1. Name the first palette, font and layout that come to mind. Those are the defaults. Set them aside.
2. For each axis, take the answer from the subject's world, not from web-design habit.
3. Commit to exactly one signature move. Everything else stays quiet.
4. Give it one signature motion with weight, taken from how the subject moves in the world (`references/motion.md`). An app that does not move reads as a mock-up; stock motion reads as a template.
5. Set a colour budget: neutrals carry the page, and colour appears at one or two named moments where it means something.

A memo or a plan gets a plain, well-set page; restraint is a direction there. A tool gets a committed one. Timid is as generic as gaudy.

## 4. Tokens first

Open the `<style>` with a `:root` block holding the whole plan:

- 4 to 6 named colour tokens (named by role: `--paper`, `--ink`, `--rule`, `--accent`, not `--blue`)
- a display font token and a body font token, each with a real fallback stack
- a spacing or type scale
- the layout idea as a one-line comment

Build everything else from those tokens. A raw hex value further down the file is a smell.

## 5. Build inside the artifact's limits

Read `references/artifact-constraints.md` before writing. The short version:

- One file. Markup, style and script together.
- Both themes, or one theme on purpose. Never one theme by accident.
- An app fills the window with `height: 100%` from `html` down; a page is sized to its content. Neither uses `100vh`.
- Complete at rest: nothing readable waits for a scroll or click to appear.
- Works at 400px wide with no sideways scroll.
- Browser storage wrapped in `try/catch` and never relied on.

For words on the page, read `references/copy.md`.

## 6. Three tiers of rules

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

## 7. Lint

```bash
node scripts/sloplint.mjs path/to/artifact.html
```

Fix every Blocker. For each Default, either change it or add an allow comment with a real reason. "Looks nice" is not a reason; "matches the user's existing site" is.

If you cannot run Node, walk `references/tells.md` by hand against the file.

## 8. One look, then ship

If the session can render the page, look once at phone width and once at desktop width:

```bash
node scripts/shots.mjs path/to/artifact.html out/
```

It writes a 390px and a 1440px screenshot, warns if the page scrolls sideways, and lists anything that scrolls at desktop size so you can make it fit. Ask one question: *if the title were removed, could this page be about anything else?* If yes, the native detail is missing; go back to step 1. Then ask a second one: *does it look like an app someone designed, or like a document?* Make one pass of fixes and publish. Do not loop.

Tell the user the direction in one plain sentence. No hex codes, no font names, unless they ask.

## Redesigning an existing artifact

Read `references/passes.md`. In short:

1. **Audit first.** Run the linter, list every tell and where it lives. Fix nothing yet.
2. **Verdict.** Sound, patchy or generic. If the page is already sound, say so and offer small refinements. Do not redesign a good page.
3. **Propose the direction** in four lines (character, world, colour moments, signature detail) and let the user steer before you edit.
4. **Fix in ordered passes:** structure, spacing, type, colour, copy, icons and imagery, details, motion. One pass at a time, across the whole page.
5. **Report as a redline:** what changed and why, grouped by pass. Keep content and behaviour.
