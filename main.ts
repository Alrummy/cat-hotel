const fs = require('fs');
const path = require('path');

// The joke: the cat-hotel review is one star, yet the reviewer is already rebooked for tomorrow.
const text =
  'One star. The staff stared at me, knocked my water off the counter, and slept through checkout. I will be back tomorrow.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
