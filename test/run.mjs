// Smoke test: the slop fixture must fail, every example must pass.
import { spawnSync } from 'node:child_process';

const lint = 'skills/deckle/scripts/sloplint.mjs';
const cases = [
  ['test/fixtures/slop.html', 1],
  ['examples/soap-film.html', 0],
  ['examples/meeting-wheel.html', 0],
  ['examples/side-a.html', 0],
  ['examples/supper-invitation.html', 0],
  ['examples/kiln-log.html', 0],
  ['examples/crate-counter.html', 0],
  ['examples/focal.html', 0],
  ['examples/rename-proof.html', 0],
  ['examples/step-sequencer.html', 0],
];

let failed = false;
for (const [file, expected] of cases) {
  const { status } = spawnSync('node', [lint, file], { stdio: 'inherit' });
  const ok = status === expected;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} exited ${status}, expected ${expected}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
