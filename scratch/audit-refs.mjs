import fs from 'node:fs';
import path from 'node:path';

const patterns = [
  'LiquidLogo3D',
  'ProfileCardStack',
  'ResourceLoader',
  'Kenji_Resume',
  'logo.png',
  'virtual:portfolio-assets',
  'xampp',
  'XAMPP',
  'images.png',
  'images (1)',
  'images (2)',
  'images (3)',
  'images.jpeg',
  '887076376',
  '888132901',
  'portfolio-project-hover-prompt',
  'empathtune-output',
  'empathtune-dashboard',
  'empathtune-login',
  'empathtune-development',
  'empathtune-mobile-figma',
  './data',
  'local-assets',
  'tokens.css',
  'scannedMePhotos',
  'scannedTechStack',
  'assetScanner',
];

function search(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'scratch'].includes(e.name)) continue;
      search(p);
    } else if (/\.(js|jsx|mjs|css|html|json|md)$/.test(e.name)) {
      const text = fs.readFileSync(p, 'utf8');
      const lines = text.split(/\r?\n/);
      for (const pat of patterns) {
        lines.forEach((line, idx) => {
          if (line.includes(pat)) {
            console.log(`${pat} -> ${p}:${idx + 1} | ${line.trim().slice(0, 120)}`);
          }
        });
      }
    }
  }
}

search('.');
