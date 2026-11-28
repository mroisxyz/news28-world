// Copy the bundled entry image into the configured output directory.
import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

copyFileSync(new URL('./entry.png', import.meta.url), join(out, 'entry.png'));

// Deterministic confirmation: no clock, randomness, or network involved.
console.log('Copied entry.png to ' + join(out, 'entry.png'));
