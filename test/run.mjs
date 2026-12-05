// Smoke test: the slop fixture must fail, every example must pass,
// and the comparison files must lint the way docs/comparison says they do.
import { spawnSync } from 'node:child_process';

const lint = 'skills/deckle/scripts/sloplint.mjs';
const cases = [
  ['test/fixtures/slop.html', 1],
  ['examples/paper-orchard.html', 0],
  ['examples/thin-time.html', 0],
  ['examples/sticker-month.html', 0],
  ['examples/gamut.html', 0],
  ['examples/daylight.html', 0],
  ['examples/soap-film.html', 0],
  ['examples/crate-counter.html', 0],
  ['examples/analog/side-a.html', 0],
  ['examples/analog/meeting-wheel.html', 0],
  ['examples/analog/supper-invitation.html', 0],
  ['examples/analog/focal.html', 0],
  ['examples/analog/kiln-log.html', 0],
  ['examples/analog/rename-proof.html', 0],
  ['examples/analog/step-sequencer.html', 0],
  ['docs/comparison/deckle/tip.html', 0],
  ['docs/comparison/deckle/budget.html', 0],
  ['docs/comparison/deckle/hiragana.html', 0],
  ['docs/comparison/deckle/weather.html', 0],
  ['docs/comparison/deckle-v1/tip.html', 0],
  ['docs/comparison/deckle-v1/budget.html', 0],
  ['docs/comparison/deckle-v1/hiragana.html', 0],
  ['docs/comparison/deckle-v1/weather.html', 0],
  ['docs/comparison/deckle-v2/tip.html', 0],
  ['docs/comparison/deckle-v2/budget.html', 0],
  ['docs/comparison/deckle-v2/hiragana.html', 0],
  ['docs/comparison/deckle-v2/weather.html', 0],
  ['docs/comparison/plain/tip.html', 1],
  ['docs/comparison/plain/budget.html', 1],
  ['docs/comparison/plain/hiragana.html', 1],
  ['docs/comparison/plain/weather.html', 1],
];

let failed = false;
for (const [file, expected] of cases) {
  const { status } = spawnSync('node', [lint, file], { stdio: 'inherit' });
  const ok = status === expected;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} exited ${status}, expected ${expected}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
