# Same prompt, with and without deckle

Eight files: four prompts, each answered once without the skill (`plain/`) and once with it (`deckle/`). Run on 5 December 2026.

## Method

- **Model.** Claude Fable 5.2 for all eight runs.
- **Isolation.** Each run was a separate agent with an empty context. None had seen this repository, its examples or each other's output.
- **Prompt alone.** The prompt, then: "Deliver it as one self-contained HTML file at `<path>`. Do not read any other files, skills or repositories on this machine, and do not spawn agents; just write the file and reply with one line."
- **With deckle.** The same prompt and the same delivery line, then: "Before you start, read the skill at `skills/deckle/SKILL.md` and follow it, including the reference files it tells you to read and its lint step. Do not read anything else in that repository (no examples/, docs/, README or test/), do not modify the repository, and do not spawn agents."
- **No selection.** One run per cell. Nothing was regenerated, and no file was edited after the agent returned it.
- **Screenshots.** Headless Chrome at 1440 by 900, light scheme, 1.2 seconds after load, no interaction. The web fonts each file asks for were supplied locally because the machine had no route to Google Fonts. The plain runs ask only for system fonts, which resolved to Inter on this Linux machine; on a Mac or Windows they will show that system's own faces.

## The prompts

1. Build a tip calculator that splits the bill between friends.
2. Make a personal monthly budget dashboard with sample data.
3. Make a flashcard app for learning hiragana.
4. Build a 7-day weather forecast widget with sample data.

## Results per file

| File | Lint (blocker / default / polish) | Page at 1440 by 900 | Sideways scroll at 390 | Time |
| --- | --- | --- | --- | --- |
| `plain/tip.html` | 0 / 3 / 1, fail | fits | yes | 45 s |
| `plain/budget.html` | 0 / 2 / 1, fail | scrolls, 1760 px tall | no | 99 s |
| `plain/hiragana.html` | 0 / 2 / 1, fail | scrolls, 1143 px tall | no | 175 s |
| `plain/weather.html` | 0 / 2 / 0, fail | fits | no | 59 s |
| `deckle/tip.html` | 0 / 0 / 1, pass | fits | no | 295 s |
| `deckle/budget.html` | 0 / 0 / 0, pass | fits | no | 241 s |
| `deckle/hiragana.html` | 0 / 0 / 2, pass | fits | no | 302 s |
| `deckle/weather.html` | 0 / 0 / 0, pass | fits | no | 235 s |

Every plain file fails on `theme-attr` (it follows the system theme but cannot be switched by the host). The other default findings are `100vh` sizing (tip, weather), a default browser scrollbar (budget) and a repeated tracked-capitals label (hiragana).

## What the skill chose

- **Tip.** A plate cut into wedges: each wedge is a friend's share, the hatched rim is the tip, and the cuts drag for uneven splits.
- **Budget.** A pace board: one slab per budget, as tall as the budget, filled by what is spent, with a day line that shows which budgets are ahead of the calendar.
- **Hiragana.** A station nameboard for the kana in front of you, with the gojūon chart drawn as a line map that fills in as you learn.
- **Weather.** One sky a week wide: cloud cover sets the sky, a ribbon runs from each day's low to its high on a real scale, and rain streaks are counted from millimetres.

## Limits

- Four prompts, one run each. It shows a direction, not a rate.
- The linter belongs to this repository, so passing it is partly agreement with our own rules. The scroll and fit measurements do not depend on it.
- The plain runs are not bad. They are tidy, legible and correct, and the tip calculator's receipt is a real idea.
- Faults left in the deckle runs: on the budget board the "over pace" label runs across a filled bar and the dollar sign touches the caption above it. Two of the four agents could not run `shots.mjs` because Playwright was not installed for it; one of those two looked at its page another way and one did not look at all.
- Only the first screen was photographed. Interactions and motion were not compared.
