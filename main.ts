// One Funny Line: An AI Agent's Week — make.fun entry (Node 22, stdlib only).
// The program copies line.txt beside this file to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 160 characters, not only white space,
// and the judge reads exactly the bytes copied, so write no line end
// you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no clock, no randomness — the same bytes
// on every run, so the grader's two runs agree.

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

copyFileSync(new URL('./line.txt', import.meta.url), join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt'));
