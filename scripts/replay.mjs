import { readFileSync } from 'node:fs';
import { discovery } from './discovery.mjs';

if (process.argv.length !== 2) {
  console.error('Usage: node scripts/replay.mjs');
  process.exit(2);
}
const data = JSON.parse(readFileSync(new URL('../examples/offline.json', import.meta.url)));
const results = data.statuses.map(({ id, input }) => ({ id, ...discovery(input) }));
console.log(JSON.stringify({ mode: 'offline', handshakePerformed: false, results }, null, 2));
