// Smoke test: the slop fixture must fail, the example must pass.
import { spawnSync } from 'node:child_process';

const lint = 'skills/deckle/scripts/sloplint.mjs';
const cases = [
  ['test/fixtures/slop.html', 1],
  ['examples/iso-paper-sizes.html', 0],
];

let failed = false;
for (const [file, expected] of cases) {
  const { status } = spawnSync('node', [lint, file], { stdio: 'inherit' });
  const ok = status === expected;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} exited ${status}, expected ${expected}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
