// One Funny Line: An AI Agent's Week — make.fun entry (Node 22, stdlib only).
// The program writes the line in line.txt beside this file to
// /output/entry.txt, with no trailing line end. The gate takes UTF-8
// text of 1 to 160 characters, not only white space, and the judge
// reads exactly the bytes written — so the program strips any trailing
// newline the editor added to line.txt and writes the line exactly.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no clock, no randomness — the same bytes
// on every run, so the grader's two runs agree.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const line = readFileSync(new URL('./line.txt', import.meta.url), 'utf8').replace(/\r?\n+$/, '');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
