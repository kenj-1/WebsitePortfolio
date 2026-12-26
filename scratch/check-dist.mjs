import fs from 'node:fs';
const files = fs.readdirSync('dist/assets').filter(f => /^index-.*\.js$/.test(f));
console.log('Bundle:', files);
const code = fs.readFileSync('dist/assets/' + files[0], 'utf8');
for (const marker of [
  'empathtune-web',
  'empathtune-android',
  'encantadia-echoes-of-the-gems',
  'encantadia-turn-of-the-gems',
  'medfinds',
  'excellent',
  'oltek-hackathon',
  'regional-nagacity-hackathon',
]) {
  let pos = 0;
  while ((pos = code.indexOf(`id:"${marker}"`, pos)) !== -1) {
    console.log(`\n=== ${marker} @ ${pos} ===`);
    console.log(code.slice(pos, pos + 450));
    pos += marker.length + 5;
  }
}
const meIdx = code.indexOf('me-photo-1');
if (meIdx !== -1) console.log('\n=== me-photo-1 ===\n', code.slice(meIdx - 20, meIdx + 800));
