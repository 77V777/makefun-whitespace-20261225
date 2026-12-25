// Collapse space/tab runs to one space and trim each line, fast.
import { readFileSync } from 'node:fs';
const s = readFileSync(process.argv[2], 'utf8');
process.stdout.write(s.replace(/[ \t]+/g, ' ').replace(/^ | $/gm, ''));
