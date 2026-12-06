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
  ['examples/showpieces/calculator.html', 0],
  ['examples/showpieces/countdown.html', 0],
  ['examples/showpieces/memory.html', 0],
  ['examples/showpieces/notfound.html', 0],
  ['examples/showpieces/pricing.html', 0],
  ['examples/showpieces/synth.html', 0],
  ['examples/one-shot/breathing.html', 0],
  ['examples/one-shot/converter.html', 0],
  ['examples/one-shot/dice.html', 0],
  ['examples/one-shot/landing-kilnmouth.html', 0],
  ['examples/one-shot/landing-northfold.html', 0],
  ['examples/one-shot/landing-sloworbit.html', 0],
  ['examples/one-shot/login-perihelion.html', 0],
  ['examples/one-shot/login-saltmarsh.html', 0],
  ['examples/one-shot/metronome.html', 0],
  ['examples/one-shot/moon.html', 0],
  ['examples/one-shot/palette.html', 0],
  ['examples/one-shot/password.html', 0],
  ['examples/one-shot/signup-loomwave.html', 0],
  ['examples/one-shot/water.html', 0],
  ['examples/one-shot/worldclock.html', 0],
  ['examples/long-way-round.html', 0],
  ['docs/comparison/video/plain/calculator.html', 1],
  ['docs/comparison/video/plain/landing-kilnmouth.html', 1],
  ['docs/comparison/video/plain/landing-sloworbit.html', 1],
  ['docs/comparison/video/plain/login-saltmarsh.html', 1],
  ['docs/comparison/video/plain/metronome.html', 1],
  ['docs/comparison/video/plain/moon.html', 1],
  ['docs/comparison/video/plain/password.html', 1],
  ['docs/comparison/video/plain/pricing.html', 1],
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
