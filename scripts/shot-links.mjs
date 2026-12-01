// Prints share links for the worked examples, so screenshots of the real app show real screens:
// node scripts/shot-links.mjs [base]  ->  one "slug url" line per example
import { encodeShare } from '../src/lib/share.js';
import { EXAMPLES, exampleProject } from '../src/lib/agentkit.js';
const base = process.argv[2] || 'http://localhost:8765/app/';
for (const e of EXAMPLES) console.log(e.slug, base + '#p=' + await encodeShare(JSON.stringify(exampleProject(e.slug))));
