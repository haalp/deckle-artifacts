// Smoke test: the slop fixture must fail, every example must pass.
import { spawnSync } from 'node:child_process';

const lint = 'skills/deckle/scripts/sloplint.mjs';
const cases = [
  ['test/fixtures/slop.html', 1],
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
];

let failed = false;
for (const [file, expected] of cases) {
  const { status } = spawnSync('node', [lint, file], { stdio: 'inherit' });
  const ok = status === expected;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} exited ${status}, expected ${expected}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
