# Same prompt, with and without deckle

Four prompts, each answered once without the skill (`plain/`) and with it (`deckle/`). Run on 5 December 2026. The skill column was run three times, with a change to the skill between rounds; all three rounds are here.

## Method

- **Model.** Claude Fable 5.2 for all eight runs.
- **Isolation.** Each run was a separate agent with an empty context. None had seen this repository, its examples or each other's output.
- **Prompt alone.** The prompt, then: "Deliver it as one self-contained HTML file at `<path>`. Do not read any other files, skills or repositories on this machine, and do not spawn agents; just write the file and reply with one line."
- **With deckle.** The same prompt and the same delivery line, then: "Before you start, read the skill at `skills/deckle/SKILL.md` and follow it, including the reference files it tells you to read and its lint step. Do not read anything else in that repository (no examples/, docs/, README or test/), do not modify the repository, and do not spawn agents."
- **No selection.** One run per cell per round. No file was edited after the agent returned it, and no run was thrown away: the first round of the skill column is in `deckle-v1/`.
- **Three rounds.** After round one we judged the skill's output original but flat, and added the "commit before you code" step to `SKILL.md` (material, light, one bold move, written down before any markup) and a Chrome fallback to `shots.mjs`. After round two we judged it bolder but crowded, and added "then subtract" (the hero owns the window, one strip of everything else) and up to three look-and-revise passes. Each time the skill column was run again in four new contexts. The plain column was run once; it does not depend on the skill.
- **Screenshots.** Headless Chrome at 1440 by 900, light scheme, 1.2 seconds after load, no interaction. The web fonts each file asks for were supplied locally because the machine had no route to Google Fonts. The plain runs ask only for system fonts, which resolved to Inter on this Linux machine; on a Mac or Windows they will show that system's own faces. Only the Latin subsets of the Japanese web fonts were supplied, so kana in the hiragana screenshots are drawn in the machine's Noto face.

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
| `deckle/tip.html` | 0 / 0 / 0, pass | fits | no | 347 s |
| `deckle/budget.html` | 0 / 0 / 1, pass | fits | no | 338 s |
| `deckle/hiragana.html` | 0 / 0 / 1, pass | fits | no | 419 s |
| `deckle/weather.html` | 0 / 0 / 0, pass | fits | no | 272 s |

Every plain file fails on `theme-attr` (it follows the system theme but cannot be switched by the host). The other default findings are `100vh` sizing (tip, weather), a default browser scrollbar (budget) and a repeated tracked-capitals label (hiragana).

## What the skill chose

- **Tip.** A glass tank: the bill is one liquid, the tip floats on it as a layer you drag, and the walls between friends drag to shift shares.
- **Budget.** The month as a wall-to-wall stack of stepped slabs under a take-home ceiling, with the one number that matters set huge in the air above it.
- **Hiragana.** Each kana as a window-tall bead of black lacquer on a field coloured by its vowel.
- **Weather.** Seven tall panes of computed sky, midnight to midnight from top to bottom; the chosen day widens and carries its temperature.

## Earlier rounds

Same prompts, same instructions, same model; only the skill differs.

### Round two

After "commit before you code", before "then subtract".

| Prompt | Round two | Lint | Time |
| --- | --- | --- | --- |
| Tip | [![Tip, round two](screenshots/v2/tip-deckle.png)](deckle-v2/tip.html) | 0 / 0 / 1 | 354 s |
| Budget | [![Budget, round two](screenshots/v2/budget-deckle.png)](deckle-v2/budget.html) | 0 / 0 / 1 | 475 s |
| Hiragana | [![Hiragana, round two](screenshots/v2/hiragana-deckle.png)](deckle-v2/hiragana.html) | 0 / 0 / 1 | 257 s |
| Weather | [![Weather, round two](screenshots/v2/weather-deckle.png)](deckle-v2/weather.html) | 0 / 0 / 0 | 382 s |

### Round one

Before the "commit before you code" step.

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
- Rounds two and three are further attempts at the skill column after we changed the skill, which is why every round is published. Tuning a skill against four prompts and then showing those four prompts flatters it; new prompts may do worse.
- Only the first screen was photographed. Interactions and motion were not compared.

## Eight more pairs

Run on 6 December 2026 for the pairs shown in the main README. The plain files are in `video/plain/`; the skill's side of each pair is the file in `examples/one-shot/` or `examples/showpieces/`.

- **Plain side.** The prompt, then the same delivery line as above. One attempt, unedited.
- **Skill side.** Six are one-shot runs (prompt, delivery line, "read the skill and follow it"). Two, the calculator and the pricing page, also had the showpiece sentence, so those rows are not like for like.
- **Selection.** These eight prompts were chosen after the skill's outputs existed. They illustrate the difference; they do not measure it.
- **Brands.** Saltmarsh, Kilnmouth, Slow Orbit and Marginalia are invented. Both sides were told to use no real names, no invented reviews and no working backend or checkout.

| File in `video/plain/` | Lint (blocker / default / polish) | Page at 1440 by 900 |
| --- | --- | --- |
| `metronome.html` | 0 / 1 / 0, fail | fits |
| `password.html` | 0 / 2 / 1, fail | fits |
| `moon.html` | 0 / 2 / 1, fail | fits |
| `login-saltmarsh.html` | 0 / 2 / 0, fail | fits |
| `landing-kilnmouth.html` | 0 / 3 / 1, fail | scrolls |
| `landing-sloworbit.html` | 0 / 1 / 1, fail | scrolls |
| `calculator.html` | 0 / 1 / 0, fail | fits |
| `pricing.html` | 0 / 2 / 1, fail | scrolls, and scrolls sideways at 390 |
