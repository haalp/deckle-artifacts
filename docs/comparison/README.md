# Same prompt, with and without deckle

Four prompts, each answered once without the skill (`plain/`) and with it (`deckle/`). Run on 5 December 2026. The skill column was run twice, once before and once after a change to the skill; both rounds are here.

## Method

- **Model.** Claude Fable 5.2 for all eight runs.
- **Isolation.** Each run was a separate agent with an empty context. None had seen this repository, its examples or each other's output.
- **Prompt alone.** The prompt, then: "Deliver it as one self-contained HTML file at `<path>`. Do not read any other files, skills or repositories on this machine, and do not spawn agents; just write the file and reply with one line."
- **With deckle.** The same prompt and the same delivery line, then: "Before you start, read the skill at `skills/deckle/SKILL.md` and follow it, including the reference files it tells you to read and its lint step. Do not read anything else in that repository (no examples/, docs/, README or test/), do not modify the repository, and do not spawn agents."
- **No selection.** One run per cell per round. No file was edited after the agent returned it, and no run was thrown away: the first round of the skill column is in `deckle-v1/`.
- **Two rounds.** After round one we judged the skill's output original but flat, added the "commit before you code" step to `SKILL.md` (material, light, one bold move, written down before any markup) and a Chrome fallback to `shots.mjs`, and ran the skill column again in four new contexts. The plain column was run once; it does not depend on the skill.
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
| `deckle/tip.html` | 0 / 0 / 1, pass | fits | no | 354 s |
| `deckle/budget.html` | 0 / 0 / 1, pass | fits | no | 475 s |
| `deckle/hiragana.html` | 0 / 0 / 1, pass | fits | no | 257 s |
| `deckle/weather.html` | 0 / 0 / 0, pass | fits | no | 382 s |

Every plain file fails on `theme-attr` (it follows the system theme but cannot be switched by the host). The other default findings are `100vh` sizing (tip, weather), a default browser scrollbar (budget) and a repeated tracked-capitals label (hiragana).

## What the skill chose

- **Tip.** The bill poured as glossy resin slabs, one per friend: a slab's width is that friend's share, the frosted layer on top is the tip, and the seams drag for uneven splits.
- **Budget.** A glass tank of the month's spending money, one liquid layer per envelope, with the level at each day's end drawn against an even pace.
- **Hiragana.** A lit station name sign for the kana in front of you, with a route board of the eleven rows that fills in as you learn.
- **Weather.** One strip of computed sky a week long, day and night, with the sun's path, cloud, rain, a temperature line and an hour cursor to scrub.

## Round one

The skill column before the "commit before you code" step. Same prompts, same instructions, same model.

| Prompt | Round one | Lint | Time |
| --- | --- | --- | --- |
| Tip | [![Tip, round one](screenshots/v1/tip-deckle.png)](deckle-v1/tip.html) | 0 / 0 / 1 | 295 s |
| Budget | [![Budget, round one](screenshots/v1/budget-deckle.png)](deckle-v1/budget.html) | 0 / 0 / 0 | 241 s |
| Hiragana | [![Hiragana, round one](screenshots/v1/hiragana-deckle.png)](deckle-v1/hiragana.html) | 0 / 0 / 2 | 302 s |
| Weather | [![Weather, round one](screenshots/v1/weather-deckle.png)](deckle-v1/weather.html) | 0 / 0 / 0 | 235 s |

Round one's concepts were sound (a plate cut into wedges, a pace board, a station sign, a week-wide sky) but drawn mostly in flat fills. Two of its four agents could not run `shots.mjs`, and one shipped without looking; its budget board has a label running over a filled bar. In round two all four agents looked at a screenshot before finishing.

## Limits

- Four prompts, one run each. It shows a direction, not a rate.
- The linter belongs to this repository, so passing it is partly agreement with our own rules. The scroll and fit measurements do not depend on it.
- The plain runs are not bad. They are tidy, legible and correct, and the tip calculator's receipt is a real idea.
- Faults left in the round-two runs: the hiragana sign has a stray yellow mark in its bottom-left corner and an unexplained white square on its red band.
- Round two is a second attempt at the skill column after we changed the skill, which is why round one is published beside it. Judge the change by comparing the two.
- Only the first screen was photographed. Interactions and motion were not compared.
