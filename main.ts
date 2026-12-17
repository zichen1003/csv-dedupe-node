import { mkdirSync, writeFileSync } from 'node:fs';

// The entry: a short Node program (main.mjs) that deduplicates CSV rows.
const entry = `// main.mjs — fastest CSV dedupe: whole-line, first occurrence wins.
// No field parsing, so quoted commas need no special handling; latin1
// maps bytes 1:1, skipping UTF-8 decode while keeping rows byte-exact
// (CRLF rows therefore compare and print exactly as read).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'latin1').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
  const seen = new Set();
  const out = lines.length ? [lines[0]] : []; // header once, unchanged
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], n = seen.size;
    seen.add(row); // one Set lookup: size grows only for a new row
    if (seen.size !== n) out.push(row);
  }
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    out.length ? out.join('\\n') + '\\n' : '', 'latin1');
}
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
