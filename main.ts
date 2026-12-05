// make.fun entry: "One Line Only: The Late-for-Work Excuse Contest".
// Writes one excuse line (1 to 120 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "I'm late because I stopped to let a man merge, and he turned out to be my replacement.";

const length = [...LINE].length;
if (length < 1 || length > 120 || LINE.includes('\n')) {
  throw new Error(`entry must be one line of 1 to 120 characters, got ${length}`);
}

const dir = process.env.OUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, 'utf8');
