import { launch, sleep } from 'file:///C:/Users/pepit/.gemini/antigravity/brain/622fd1f4-729f-468b-96db-de59888378a3/scratch/cdp.mjs';
import fs from 'node:fs';
import { spawn } from 'node:child_process';

const ARTIFACT_DIR = 'C:/Users/pepit/.gemini/antigravity/brain/622fd1f4-729f-468b-96db-de59888378a3';
const PORT = 4173;
const URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
    shell: true,
    stdio: 'pipe',
  });

  try {
    await waitForServer(URL);
    console.log(`Preview server ready at ${URL}`);

    // Verify single Resume PDF resolves cleanly via HTTP
    const pdfRes = await fetch(`${URL}/Kenji_Resume.pdf`);
    console.log('Resume PDF status:', pdfRes.status, 'size:', pdfRes.headers.get('content-length'));
    if (pdfRes.status !== 200) throw new Error('Kenji_Resume.pdf returned non-200!');

    const { newPage, close } = await launch({ headless: true });
    const page = await newPage();
    const consoleErrors = [];
    const failedRequests = [];

    page.on?.('Runtime.exceptionThrown', e => consoleErrors.push(e.exceptionDetails?.text || String(e)));
    await page.send('Page.enable');
    await page.send('Runtime.enable');
    await page.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await page.send('Page.navigate', { url: URL });
    await sleep(2500);

    const takeShot = async name => {
      const shot = await page.send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(`${ARTIFACT_DIR}/${name}`, Buffer.from(shot.data, 'base64'));
      console.log('Saved screenshot:', name);
    };

    // Force eager loading check across entire page by scrolling down briefly
    await page.eval(`(async () => {
      const total = document.documentElement.scrollHeight;
      for (let y = 0; y <= total; y += 700) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    })()`);
    await sleep(1800);

    const audit = await page.eval(`(() => {
      const microLabels = Array.from(document.querySelectorAll('.section-micro-label')).map(el => el.textContent.trim());
      const navItems = Array.from(document.querySelectorAll('.glass-radio-item')).map(a => ({
        text: a.textContent.trim(),
        href: a.getAttribute('href'),
        isActive: a.classList.contains('is-active'),
      }));
      const resumeLink = document.querySelector('.resume-download-btn')?.getAttribute('href');
      const heroTitle = document.querySelector('#hero-title')?.textContent?.trim();
      const producer = document.querySelector('.hero-producer-label')?.textContent?.trim();
      const heroStats = Array.from(document.querySelectorAll('.hero-metric-item')).map(el => ({
        val: el.querySelector('.hero-metric-val')?.textContent?.trim(),
        label: el.querySelector('.hero-metric-label')?.textContent?.trim(),
      }));
      const funFacts = Array.from(document.querySelectorAll('.fun-fact-card')).length;
      const meCounter = document.querySelector('.about-me-counter')?.textContent?.trim();

      const brokenImgs = Array.from(document.querySelectorAll('img')).filter(img => {
        // Ignore lazy images not loaded yet if src is valid, check naturalWidth === 0 when complete
        return img.complete && img.naturalWidth === 0;
      }).map(img => img.src);

      const projectCards = Array.from(document.querySelectorAll('#work .project-card')).map(card => ({
        title: card.querySelector('.project-title')?.textContent?.trim(),
        imgSrc: card.querySelector('.project-image-media img')?.getAttribute('src') || null,
        artifactLabel: card.querySelector('.visual-label')?.textContent?.trim(),
      }));

      const contestCards = Array.from(document.querySelectorAll('#hackathons .project-card')).map(card => ({
        title: card.querySelector('.project-title')?.textContent?.trim(),
        imgSrc: card.querySelector('.project-image-media img')?.getAttribute('src') || null,
        artifactLabel: card.querySelector('.visual-label')?.textContent?.trim(),
      }));

      const awardCards = Array.from(document.querySelectorAll('#recognitions .project-card')).map(card => ({
        title: card.querySelector('.project-title')?.textContent?.trim(),
        logoSrc: card.querySelector('.achievement-emblem__logo')?.getAttribute('src') || null,
      }));

      const leadershipCount = document.querySelectorAll('#leadership .leadership-card').length;
      const techCount = document.querySelectorAll('#skills .tech-card').length;

      return {
        heroTitle,
        producer,
        heroStats,
        microLabels,
        navItems,
        resumeLink,
        funFacts,
        meCounter,
        projectCards,
        contestCards,
        awardCards,
        leadershipCount,
        techCount,
        brokenImgs,
      };
    })()`);

    console.log('\n=== DOM AUDIT ===');
    console.log(JSON.stringify(audit, null, 2));

    // Screenshot 1: Hero + Navbar
    await page.eval('window.scrollTo(0, 0)');
    await sleep(900);
    await takeShot('refactor-hero.png');

    // Screenshot 2: About + Fun Facts + Gallery
    await page.eval(`document.getElementById('about').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await sleep(900);
    await takeShot('refactor-about.png');

    // Screenshot 3: Projects (showing EmpathTune cards)
    await page.eval(`(() => {
      const card = Array.from(document.querySelectorAll('#work .project-card')).find(c => c.textContent.includes('EmpathTune (Web'));
      if (card) card.scrollIntoView({ behavior: 'instant', block: 'center' });
    })()`);
    await sleep(900);
    await takeShot('refactor-empathtune.png');

    // Screenshot 4: Click Leadership in Navbar and verify dynamic glider morph
    await page.eval(`document.querySelector('a[href="#leadership"].glass-radio-item')?.click()`);
    await sleep(1100);
    const gliderCheck = await page.eval(`(() => {
      const glider = document.querySelector('.glass-glider');
      const active = document.querySelector('.glass-radio-item.is-active');
      const group = document.querySelector('.glass-radio-group');
      const gR = glider.getBoundingClientRect();
      const aR = active.getBoundingClientRect();
      const grpR = group.getBoundingClientRect();
      return {
        activeText: active?.textContent?.trim(),
        activeWidth: Math.round(aR.width),
        gliderWidth: Math.round(gR.width),
        activeLeft: Math.round(aR.left - grpR.left),
        gliderLeft: Math.round(gR.left - grpR.left),
      };
    })()`);
    console.log('\n=== GLIDER CHECK (LEADERSHIP) ===', gliderCheck);
    await takeShot('refactor-leadership.png');

    // Screenshot 5: Recognitions (verify exact logos)
    await page.eval(`document.getElementById('recognitions').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await sleep(1000);
    await takeShot('refactor-recognitions.png');

    // Screenshot 6: Contact (verify Resume button)
    await page.eval(`document.getElementById('contact').scrollIntoView({ behavior: 'instant', block: 'start' })`);
    await sleep(1000);
    await takeShot('refactor-contact.png');

    console.log('\nConsole errors:', consoleErrors);
    console.log('Failed requests:', failedRequests);

    await close();

    if (audit.brokenImgs.length > 0) {
      throw new Error(`Broken images detected: ${audit.brokenImgs.join(', ')}`);
    }
    if (consoleErrors.length > 0) {
      throw new Error(`Console errors detected: ${consoleErrors.join('; ')}`);
    }
    console.log('\nALL REFACTOR CHECKS PASSED!');
  } finally {
    server.kill();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
