import fs from 'node:fs';
const required = ['manifest.json','src/background.js','src/content.js','src/styles.css','src/popup.html','README.md','docs/ARCHITECTURE.md'];
const missing = required.filter(p => !fs.existsSync(p));
if (missing.length) { console.error('Missing files:', missing.join(', ')); process.exit(1); }
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
if (manifest.manifest_version !== 3) throw new Error('Manifest must be v3');
console.log('AI Parasite extension structure OK');
