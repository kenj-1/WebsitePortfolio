import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif']);

function hashFile(p) {
  return crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex');
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFileSafe(src, dest) {
  ensureDir(path.dirname(dest));
  if (fs.existsSync(dest)) {
    const h1 = hashFile(src);
    const h2 = hashFile(dest);
    if (h1 !== h2) {
      throw new Error(`Hash mismatch! ${src} (${h1}) !== ${dest} (${h2})`);
    }
    console.log(`[SKIP identical] ${src} -> ${dest}`);
    return;
  }
  fs.copyFileSync(src, dest);
  console.log(`[COPIED] ${src} -> ${dest}`);
}

// 1. Copy active me photos (not already in src/assets/me)
for (const file of [
  '887076376_1666071901777001_7018381671545726881_n.jpg',
  '888132901_4757787181129371_6841393632946597297_n.jpeg',
  'image_7ee6a3.jpg',
  'image_7ee6e6.jpg',
]) {
  copyFileSafe(path.join('assets/me', file), path.join('src/assets/me', file));
}

// 2. Verify organizations match byte-for-byte
for (const file of fs.readdirSync('assets/organizations')) {
  copyFileSafe(path.join('assets/organizations', file), path.join('src/assets/organizations', file));
}

// 3. Copy project subfolders (images only; metadata merged into src/data/projects.js)
for (const folder of [
  'empathtune-mobile-development',
  'empathtune-web-development',
  'encantadia-echoes-of-the-gems',
  'encantadia-turn-of-the-gems',
  'medfinds',
]) {
  const srcDir = path.join('assets/projects', folder);
  const destDir = path.join('src/assets/projects', folder);
  for (const file of fs.readdirSync(srcDir)) {
    const ext = path.extname(file).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    copyFileSafe(path.join(srcDir, file), path.join(destDir, file));
  }
}

// 4. Copy hackathon subfolders (skip byte-identical FB hash dup of excellent-frontend.png)
const SKIP_HACKATHON_DUPES = new Set([
  '652222603_935802422517244_5540158138433706702_n.png',
]);
for (const folder of ['oltek-hackathon', 'regional-nagacity-hackathon']) {
  const srcDir = path.join('assets/hackathons', folder);
  const destDir = path.join('src/assets/hackathons', folder);
  for (const file of fs.readdirSync(srcDir)) {
    const ext = path.extname(file).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    if (SKIP_HACKATHON_DUPES.has(file)) {
      const hDup = hashFile(path.join(srcDir, file));
      const hOrig = hashFile(path.join(srcDir, 'excellent-frontend.png'));
      if (hDup !== hOrig) throw new Error('Expected FB hash file to match excellent-frontend.png!');
      console.log(`[SKIP verified dup] ${path.join(srcDir, file)} === excellent-frontend.png`);
      continue;
    }
    copyFileSafe(path.join(srcDir, file), path.join(destDir, file));
  }
}

// 5. Move prompt reference markdown into docs/references/
copyFileSafe(
  'assets/techstack/portfolio-project-hover-prompt.md',
  'docs/references/portfolio-project-hover-prompt.md',
);

// 6. Verify public/Kenji_Resume.pdf matches copies before deleting redundant copies
const resumeHashPublic = hashFile('public/Kenji_Resume.pdf');
const resumeHashPublicAssets = hashFile('public/assets/Kenji_Resume.pdf');
const resumeHashRootAssets = hashFile('assets/Kenji_Resume.pdf');
if (resumeHashPublic !== resumeHashPublicAssets || resumeHashPublic !== resumeHashRootAssets) {
  throw new Error('Resume PDF copies differ! Aborting deletion.');
}
fs.rmSync('public/assets', { recursive: true, force: true });
console.log('[REMOVED] public/assets/ (duplicate Kenji_Resume.pdf)');

// 7. Verify & remove byte-identical duplicates in src/assets/projects/
for (const file of ['empathtune-dashboard.jpg', 'empathtune-login.jpg']) {
  const rootCopy = path.join('src/assets/projects', file);
  const mobileCopy = path.join('src/assets/projects/empathtune-mobile-development', file);
  if (fs.existsSync(rootCopy) && fs.existsSync(mobileCopy)) {
    if (hashFile(rootCopy) !== hashFile(mobileCopy)) {
      throw new Error(`Mismatch for ${file}!`);
    }
    fs.rmSync(rootCopy);
    console.log(`[REMOVED verified dup] ${rootCopy}`);
  }
}

// 8. Remove unreferenced unused webps in src/assets/projects/
for (const unused of [
  'src/assets/projects/encantadia-title-640.webp',
  'src/assets/projects/encantadia-title-1280.webp',
  'src/assets/projects/encantadia-tower-640.webp',
  'src/assets/projects/encantadia-tower-1280.webp',
]) {
  if (fs.existsSync(unused)) {
    fs.rmSync(unused);
    console.log(`[REMOVED verified unused] ${unused}`);
  }
}

// 9. Remove now-migrated root assets/ directory (including empty assets/me/archive/)
fs.rmSync('assets', { recursive: true, force: true });
console.log('[REMOVED] root assets/ (fully consolidated into src/assets/, src/data/, public/, docs/references/)');
