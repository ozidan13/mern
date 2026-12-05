#!/usr/bin/env node
/**
 * scripts/qa-v4-chrome.mjs
 * Zero-dependency Headless Chrome CDP multi-viewport QA verifier & screenshotter
 *
 * Usage:
 *   node scripts/qa-v4-chrome.mjs --track foundations
 *   node scripts/qa-v4-chrome.mjs --file learn/foundations/how-web-works.html
 *   node scripts/qa-v4-chrome.mjs --all [--shots-dir <dir>]
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LEARN_DIR = path.join(ROOT, 'learn');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TRACKS = ['foundations', 'react', 'nodejs', 'express', 'mongodb', 'postgresql', 'prisma', 'architecture'];

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'taskviewer', width: 1366, height: 374, mobile: false },
  { name: 'tablet', width: 1024, height: 768, mobile: false },
  { name: 'mobile', width: 390, height: 736, mobile: true }
];

function startServer() {
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.json': 'application/json' };
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const fp = path.join(ROOT, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fp);
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(fp).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port })));
}

async function launchChrome() {
  const userDataDir = fs.mkdtempSync(path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'lg-qa-'));
  const proc = spawn(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('Chrome CDP launch timeout')), 15000);
    proc.stderr.on('data', chunk => {
      buf += chunk.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on('exit', code => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}): ${buf}`));
    });
  });

  return { proc, wsUrl, userDataDir };
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    this.ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    };
  }
  async open() {
    if (this.ws.readyState === 1) return;
    await new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function runQaOnFile(cdp, sessionId, baseUrl, relPath, shotDir, takeShot) {
  const url = `${baseUrl}/${relPath.replace(/\\/g, '/')}?qa=1`;
  const issues = [];
  let totalChecks = 0;

  for (const vp of VIEWPORTS) {
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.mobile
    }, sessionId);

    cdp.events.length = 0;
    await cdp.send('Page.navigate', { url }, sessionId);

    // Wait for __LG_QA_RESULT (max 6s)
    let qaRes = null;
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 150));
      const ev = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          if (!window.__LG_QA_RESULT) return null;
          const badSyn = Array.from(document.querySelectorAll('code, pre')).some(el => /syn-/.test(el.textContent));
          const hasStage = !!document.querySelector('.stage-svg, .stage canvas, .bp-stage');
          const brandRight = (() => {
            const b = document.querySelector('.brand');
            return b ? b.getBoundingClientRect().right : 0;
          })();
          return { qa: window.__LG_QA_RESULT, badSyn, hasStage, brandRight, theme: document.documentElement.dataset.theme };
        })()`,
        returnByValue: true
      }, sessionId);
      if (ev.result?.value) {
        qaRes = ev.result.value;
        break;
      }
    }

    if (!qaRes) {
      issues.push(`${vp.name}: QA_RESULT timeout`);
      continue;
    }
    const rows = qaRes.qa.rows || [];
    totalChecks += rows.length;
    const bad = rows.filter(r => r.docX > 1 || r.docY > 1);
    if (bad.length) issues.push(`${vp.name}: ${bad.length} overflows (${bad.slice(0, 3).map(b => `${b.id}:${b.docX}x${b.docY}`).join(',')})`);
    if (qaRes.badSyn) issues.push(`${vp.name}: syn- tokenizer leak`);
    if (qaRes.theme !== 'dark') issues.push(`${vp.name}: theme=${qaRes.theme} (expected dark)`);

    const pageErrors = cdp.events.filter(e =>
      (e.method === 'Runtime.exceptionThrown' || e.method === 'Log.entryAdded') &&
      (!e.params?.entry || e.params.entry.level === 'error')
    );
    // Ignore CDN network offline errors when offline, report JS exceptions
    const jsExceptions = pageErrors.filter(e => e.method === 'Runtime.exceptionThrown');
    if (jsExceptions.length) issues.push(`${vp.name}: ${jsExceptions.length} JS exception(s)`);

    if (takeShot && shotDir && (vp.name === 'desktop' || vp.name === 'mobile')) {
      await cdp.send('Runtime.evaluate', { expression: `document.getElementById('qaOk')?.click()` }, sessionId);
      await new Promise(r => setTimeout(r, 250));
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' }, sessionId);
      const safeName = relPath.replace(/[\\/]/g, '_').replace(/\.html$/, '');
      fs.writeFileSync(path.join(shotDir, `${safeName}-${vp.name}.png`), Buffer.from(shot.data, 'base64'));
    }
  }
  return { relPath, totalChecks, issues };
}

function collectFiles(args) {
  const files = [];
  const fIdx = args.indexOf('--file');
  const tIdx = args.indexOf('--track');
  if (fIdx !== -1 && args[fIdx + 1]) {
    files.push(args[fIdx + 1]);
  } else if (tIdx !== -1 && args[tIdx + 1]) {
    const t = args[tIdx + 1];
    const tDir = path.join(LEARN_DIR, t);
    for (const f of fs.readdirSync(tDir).sort()) {
      if (f.endsWith('.html') && f !== 'index.html') files.push(`learn/${t}/${f}`);
    }
  } else if (args.includes('--all')) {
    for (const t of TRACKS) {
      const tDir = path.join(LEARN_DIR, t);
      for (const f of fs.readdirSync(tDir).sort()) {
        if (f.endsWith('.html') && f !== 'index.html') files.push(`learn/${t}/${f}`);
      }
    }
  }
  return files;
}

const args = process.argv.slice(2);
const files = collectFiles(args);
if (!files.length) {
  console.error('Usage: node scripts/qa-v4-chrome.mjs [--track <name> | --file <relpath> | --all] [--shots-dir <dir>]');
  process.exit(1);
}
const sIdx = args.indexOf('--shots-dir');
const shotDir = sIdx !== -1 && args[sIdx + 1] ? path.resolve(args[sIdx + 1]) : null;
if (shotDir) fs.mkdirSync(shotDir, { recursive: true });

const { server, port } = await startServer();
const baseUrl = `http://127.0.0.1:${port}`;
const { proc, wsUrl, userDataDir } = await launchChrome();

let totalChecksAll = 0;
let failCount = 0;

try {
  const cdp = new CDP(wsUrl);
  await cdp.open();
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
  await cdp.send('Page.enable', {}, sessionId);
  await cdp.send('Runtime.enable', {}, sessionId);

  for (let i = 0; i < files.length; i++) {
    const takeShot = shotDir && (i === 0 || i === files.length - 1 || files.length <= 4);
    const res = await runQaOnFile(cdp, sessionId, baseUrl, files[i], shotDir, takeShot);
    totalChecksAll += res.totalChecks;
    if (res.issues.length) {
      failCount++;
      console.log(`FAIL  ${res.relPath} (${res.totalChecks} checks): ${res.issues.join(' | ')}`);
    } else {
      console.log(`PASS  ${res.relPath} (${res.totalChecks} checks)`);
    }
  }
  cdp.close();
} finally {
  try { proc.kill(); } catch {}
  server.close();
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}

console.log(`\nChrome QA Summary: ${files.length - failCount}/${files.length} files passed (${totalChecksAll} viewport×view checks)`);
process.exit(failCount ? 1 : 0);
