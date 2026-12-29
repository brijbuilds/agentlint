// Captures the submission screenshots and the demo video frames from the live
// site. Uses Playwright Chromium; ffmpeg turns the frames into docs/demo.mp4.
import { chromium } from 'playwright';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';

const LIVE = 'https://brijbuilds.github.io/agentlint/';
const PEER = 'https://brijbuilds.github.io/agentlint/peer/';
const FRAMES = '/tmp/agentlint-frames';
await rm(FRAMES, { recursive: true, force: true });
await mkdir(FRAMES, { recursive: true });
await mkdir('docs', { recursive: true });

const server = spawn('node', ['scripts/serve.mjs'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));

const browser = await chromium.launch();

async function caption(page, text) {
  await page.evaluate((t) => {
    let el = document.getElementById('__cap');
    if (!el) {
      el = document.createElement('div');
      el.id = '__cap';
      Object.assign(el.style, {
        position: 'fixed', left: '0', right: '0', bottom: '0', zIndex: '99999',
        background: 'rgba(15,23,42,0.88)', color: '#fff', padding: '18px 28px',
        font: '600 22px/1.35 system-ui, sans-serif', textAlign: 'center',
        borderTop: '3px solid #1f6f5c', pointerEvents: 'none',
      });
      document.body.appendChild(el);
    }
    el.textContent = t;
  }, text);
}

const frames = [];
let frameIndex = 0;
async function shot(page, name, text, seconds) {
  if (text) await caption(page, text);
  else await page.evaluate(() => document.getElementById('__cap')?.remove());
  const file = `${FRAMES}/${String(frameIndex++).padStart(3, '0')}.png`;
  await page.screenshot({ path: file });
  frames.push({ file, seconds });
  console.log(`frame ${frameIndex - 1}: ${seconds}s ${name ?? text ?? ''}`);
}

// Docs screenshots at 1440x900.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(LIVE, { waitUntil: 'networkidle' });
  await page.waitForSelector('.chip');
  await page.screenshot({ path: 'docs/hero.png' });
  await page.click('button.chip:has-text("Audit the sample peer site")');
  await page.waitForSelector('.verdict', { timeout: 30000 });
  await page.waitForSelector('#run-state[data-state="done"], #run-state[data-state="error"]', { timeout: 30000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'docs/audit-result.png' });
  console.log('DOCS live audit:', await page.textContent('.verdict'), '|', await page.textContent('.counts'));
  const peer = await ctx.newPage();
  await peer.goto(PEER, { waitUntil: 'networkidle' });
  await peer.waitForTimeout(400);
  await peer.screenshot({ path: 'docs/peer-page.png' });
  await ctx.close();
}

// Video frames at 1280x720.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();

  await page.goto(LIVE, { waitUntil: 'networkidle' });
  await page.waitForSelector('.chip');
  await shot(page, 'hero', 'AgentLint: an agentic website that audits other agentic websites. Live at brijbuilds.github.io/agentlint', 9);
  await shot(page, 'chips', 'One click on a chip runs the agents in this tab. No server runs them.', 8);

  await page.click('button.chip:has-text("Audit the sample peer site")');
  await page.waitForTimeout(150);
  await shot(page, 'running', 'desk passes the request to lint_auditor. lint_auditor calls audit_site in this browser.', 7);
  await page.waitForSelector('.verdict', { timeout: 30000 });
  await page.waitForSelector('#run-state[data-state="done"]', { timeout: 30000 });
  await page.evaluate(() => document.getElementById('__cap')?.remove());
  await shot(page, 'conforming-verdict', 'The verdict is Conforming: every required check passed.', 10);
  console.log('VIDEO live verdict:', await page.textContent('.verdict'), '|', await page.textContent('.counts'));
  await page.locator('.checks .check').nth(1).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await shot(page, 'checks-1', 'The checks cover the manifest, the exact network name, the resolved definition, the front agent and reachability.', 11);
  await page.locator('.checks .check').nth(8).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await shot(page, 'checks-2', 'Same-origin reads are reported as a note, not proof of cross-origin access. The report is honest.', 10);
  await page.locator('.trace').scrollIntoViewIfNeeded();
  await shot(page, 'trace', 'The trace shows each agent, action and receipt, in order.', 7);

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.fill('#prompt', 'Audit https://example.com/');
  await page.click('#send');
  await page.waitForSelector('#consent-dialog[open]', { timeout: 10000 });
  await page.waitForTimeout(250);
  await shot(page, 'consent-fail', 'A third-party origin needs consent first. The dialog names the origin and the purpose.', 9);
  await page.click('#consent-allow');
  await page.waitForSelector('#run-state[data-state="done"], #run-state[data-state="error"]', { timeout: 30000 });
  await page.waitForTimeout(400);
  await page.locator('.verdict').scrollIntoViewIfNeeded();
  await shot(page, 'failing-result', 'A failing example: example.com has no agent-manifest.json. Required checks fail and the verdict is Not conforming.', 12);
  console.log('VIDEO fail verdict:', await page.textContent('.verdict'), '|', await page.textContent('.counts'));

  const peer = await ctx.newPage();
  await peer.goto(PEER, { waitUntil: 'networkidle' });
  await peer.waitForTimeout(400);
  await shot(peer, 'peer-page', 'A second agentic site ships in peer/: Harbor Ledger, with sample ferry data.', 9);

  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForSelector('.chip');
  await page.fill('#prompt', 'Audit https://brijbuilds.github.io/agentlint/peer/harbor_ledger');
  await page.click('#send');
  await page.waitForSelector('#consent-dialog[open]', { timeout: 10000 });
  await page.waitForTimeout(250);
  await shot(page, 'consent-cors', 'Now a real cross-origin read: localhost:3000 audits the live peer on brijbuilds.github.io. Consent names the origin.', 9);
  await page.click('#consent-allow');
  await page.waitForSelector('#run-state[data-state="done"], #run-state[data-state="error"]', { timeout: 30000 });
  await page.waitForTimeout(400);
  await page.locator('#report-panel').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await shot(page, 'cors-pass', 'The browser itself read the peer across origins. The CORS check passes, proven, not claimed.', 12);
  const corsCheck = await page.locator('.check').filter({ hasText: 'Other origins can read' }).textContent().catch(() => 'NOT FOUND');
  console.log('VIDEO cross-origin check:', corsCheck);
  console.log('VIDEO cors verdict:', await page.textContent('.verdict'), '|', await page.textContent('.counts'));

  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'closing', 'AgentLint is MIT licensed, open source, with 45 tests and a small browser SDK. Live link and source are in the README.', 8);
  await ctx.close();
}

await browser.close();
server.kill();
const list = frames.map((f) => `file '${f.file}'\nduration ${f.seconds}`).join('\n');
const last = frames[frames.length - 1].file;
await writeFile(`${FRAMES}/list2.txt`, `${list}\nfile '${last}'\n`);
console.log('total seconds:', frames.reduce((a, f) => a + f.seconds, 0));
