import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = readdirSync(inputDir).find((f) => f.endsWith('.in'));
if (!name) throw new Error(`no .in file found in ${inputDir}`);

// Order matters: each pattern runs on the output of the one before it.
const result = readFileSync(`${inputDir}/${name}`, 'utf8')
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync(`${outputDir}/${name.slice(0, -3)}.out`, result);
