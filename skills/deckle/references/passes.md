# Redesign passes

For an artifact that already exists. Work like a designer marking up a print: find everything first, agree a direction, then fix in a fixed order.

## 1. Audit before touching anything

Run the linter, then read the file and look at the render if you can. List every tell with where it lives (selector, section or line). Do not fix as you go; fixes made mid-audit hide the pattern.

Group the list by pass (below), so the user sees the shape of the work.

## 2. Verdict

Say one of three things, plainly:

- **Sound.** The page has a direction and holds to it. Offer two or three small refinements and stop. Do not redesign a good page to justify the request.
- **Patchy.** There is a direction, broken in places. Keep it, run only the passes that are needed.
- **Generic.** No direction. Go to step 3.

## Scope

Pick how far to go from the verdict, and say which you picked:

- **Clean:** remove tells only. Nothing is redesigned.
- **Polish:** keep the existing palette, type and layout; fix spacing, states and copy; list bigger ideas as suggestions.
- **Full:** new direction, all passes.

Two things to hold on to in every scope. Quiet chrome, rich moments: backgrounds, borders, buttons and labels stay neutral, and colour and detail go into one or two places in the content. And clean is not finished: a tidy screen that could belong to any product is still generic.

## 3. Propose the direction, then wait

Before editing, give the user four lines they can steer:

- **Character:** two or three words taken from the product (for example "drafting office", "ship's log").
- **World:** where the materials come from.
- **Colour moments:** the one or two places colour will appear, and what it marks there.
- **Signature detail:** the single memorable thing.

If the user is present, wait for a yes or a correction. If working unattended, state the direction at the top of your reply and continue.

## 4. Passes, in this order

Each pass touches one thing. Finish it across the whole page before starting the next. The order runs from what moves the most pixels to what moves the fewest, so later passes are not undone by earlier ones.

| # | Pass | Do | Stop when |
| --- | --- | --- | --- |
| 1 | Structure | Replace the template skeleton with the form the subject uses (see `directions.md`). Delete sections that hold no real content. | Every section has a job |
| 2 | Spacing | One scale. Gaps between groups larger than gaps within them. Sibling padding identical. | No one-off values remain |
| 3 | Type | Two families at most, one scale, measure near 65 characters, tabular numerals in columns. | Hierarchy reads with colour switched off |
| 4 | Colour | Strip to neutrals first. Then add colour back only at the agreed moments. | The colour budget holds (below) |
| 5 | Copy | Cut stock phrases, shouting capitals and exclamation marks. Headings state content. Controls state actions. | Nothing could be pasted onto another product |
| 6 | Icons and imagery | Remove emoji markers and decorative blobs. Show the real thing: the product, the data, the object. One icon set, one stroke weight, or none. | Every image shows something true |
| 7 | Details | Radius, borders, shadows by role. Focus states. Empty, loading and error states. | Repeated elements match exactly |
| 8 | Motion | Only where it explains a change of state. Guard with `prefers-reduced-motion`. | Nothing moves for its own sake |

## The colour budget

- Neutrals carry the page. They are not counted.
- One or two **colour moments**: specific places where the accent appears and means something (the primary action, the current state, the one figure that matters).
- Semantic colours (good, warning, critical) are counted separately and used only for state.
- If you want a third moment, remove one first.

A quick test: squint at the page. The coloured spots you still see should be exactly the moments you named.

## Report as a redline

When done, give the user a short change list grouped by pass: what was there, what it is now, why. No full rewrite silently swapped in. Keep content and behaviour unless the user asked otherwise, and say so if a fact on the old page looked invented.
