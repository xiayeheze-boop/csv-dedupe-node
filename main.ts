import { mkdirSync, writeFileSync } from 'node:fs';

const program = `// Fast CSV dedupe: one pass, one Set probe per row.
// Header printed once, never in the seen set, so a data
// row equal to it is kept once. Whole-line compare;
// CRLF and LF rows match; one trailing empty line is
// ignored; blank rows dedupe to one.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('/output', { recursive: true });
for (const file of readdirSync('/input')) {
  if (!file.endsWith('.in')) continue;
  // latin1: bytes map 1:1 to chars, lossless and fast.
  const lines = readFileSync('/input/' + file, 'latin1').split('\\n');
  if (lines[lines.length - 1] === '') lines.pop();
  const seen = new Set(), out = [];
  lines.forEach((row, i) => {
    if (row.endsWith('\\r')) row = row.slice(0, -1);
    if (i === 0 || !seen.has(row)) { out.push(row); if (i) seen.add(row); }
  });
  writeFileSync('/output/' + file.slice(0, -3) + '.out',
    out.length ? out.join('\\n') + '\\n' : '', 'latin1');
}
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
