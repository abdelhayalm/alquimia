import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Static build: no payment, signup API or worker in this edition.
const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'public');
await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });
for (const name of await fs.readdir(root)) {
  if (name !== 'build.mjs' && /\.(html|css|js|xml|txt)$/.test(name)) await fs.copyFile(path.join(root, name), path.join(output, name));
}
await fs.cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
await fs.writeFile(path.join(output, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
`);
console.log('Built public/ as a static website (no payment edition).');
