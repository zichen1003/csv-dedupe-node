import { mkdirSync, writeFileSync } from 'node:fs';

// The entry: a short Node program (main.mjs) that deduplicates CSV rows.
const entry = `// main.mjs — fastest CSV dedupe: whole-line, first occurrence wins.
// No field parsing (quoted commas safe); latin1 is byte-exact (CRLF too)
// and skips UTF-8 decode.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('/output', { recursive: true });
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'latin1').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // one trailing empty line ignored
  const seen = new Set(), out = new Array(lines.length); // presized output
  let m = 0;
  if (lines.length) out[m++] = lines[0]; // header once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], n = seen.size;
    seen.add(row); // one lookup: size grows only if row is new
    if (seen.size !== n) out[m++] = row;
  }
  out.length = m;
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    m ? out.join('\\n') + '\\n' : '', 'latin1');
}
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
