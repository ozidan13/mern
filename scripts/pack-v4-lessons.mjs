#!/usr/bin/env node
/**
 * scripts/pack-v4-lessons.mjs
 * Safe, $-proof v4.0 Dark Midnight Blueprint 3D Studio packer for F:\work\mern\learn\
 *
 * Usage:
 *   node scripts/pack-v4-lessons.mjs --track foundations
 *   node scripts/pack-v4-lessons.mjs --file learn/foundations/how-web-works.lesson.json
 *   node scripts/pack-v4-lessons.mjs --all
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LEARN_DIR = path.join(ROOT, 'learn');
const SHELL_PATH = 'C:\\Users\\almoh\\.gemini\\config\\skills\\lesson-game\\assets\\lesson-shell.html';
const LESSON_TOOL = 'C:\\Users\\almoh\\.gemini\\config\\skills\\lesson-game\\scripts\\lesson-tool.mjs';

const TRACKS = ['foundations', 'react', 'nodejs', 'express', 'mongodb', 'postgresql', 'prisma', 'architecture'];

function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function extractFsaMetas(htmlPath, relHtmlPath) {
  let src = '';
  if (fs.existsSync(htmlPath)) {
    src = fs.readFileSync(htmlPath, 'utf8');
  }
  let matches = src.match(/<meta\s+name=["']fsa-[^"']+["']\s+content=["'][^"']*["']\s*\/?>/gi) || [];
  if (matches.length < 8) {
    try {
      const headSrc = execFileSync('git', ['-C', ROOT, 'show', `HEAD:${relHtmlPath.replace(/\\/g, '/')}`], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore']
      });
      const headMatches = headSrc.match(/<meta\s+name=["']fsa-[^"']+["']\s+content=["'][^"']*["']\s*\/?>/gi) || [];
      if (headMatches.length >= matches.length) matches = headMatches;
    } catch {
      // ignore if file is new in git
    }
  }
  return matches.map(m => '  ' + m.trim().replace(/&amp;amp;/g, '&amp;'));
}

function runLessonToolLint(targetPath) {
  try {
    execFileSync('node', [LESSON_TOOL, 'lint', targetPath], { encoding: 'utf8', stdio: 'pipe' });
    return { ok: true, output: '' };
  } catch (err) {
    return { ok: false, output: (err.stdout || '') + (err.stderr || '') || err.message };
  }
}

function packOne(jsonPath, shellTemplate) {
  const relJson = path.relative(ROOT, jsonPath);
  const outHtml = jsonPath.replace(/\.lesson\.json$/i, '.html');
  const relHtml = path.relative(ROOT, outHtml);

  const rawJson = fs.readFileSync(jsonPath, 'utf8');
  const data = JSON.parse(rawJson);

  // 1. Pre-pack lint on JSON
  const preLint = runLessonToolLint(jsonPath);
  if (!preLint.ok) {
    return { file: relJson, ok: false, stage: 'pre-lint', error: preLint.output };
  }

  // 2. Preserve 9 <meta name="fsa-*"> tags
  const fsaMetas = extractFsaMetas(outHtml, relHtml);
  if (fsaMetas.length < 8) {
    return { file: relJson, ok: false, stage: 'meta', error: `Expected >= 8 fsa-* meta tags, found ${fsaMetas.length}` };
  }

  // 3. Safe function-replacer injection (immune to $1, $ref, $match, $')
  let html = shellTemplate;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escAttr(data.title)} — CodeHub Game</title>`);
  const descMeta = `<meta name="description" content="${escAttr(data.subtitle || data.title)}">`;
  html = html.replace(/<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i, () => `${descMeta}\n${fsaMetas.join('\n')}`);

  // Compact JSON inside HTML keeps packed size safely <= 260 KB even on deep DB tracks
  const compactJson = JSON.stringify(data).replace(/<\//g, '<\\/');
  const dataRe = /<script\s+id=["']lesson-data["']\s+type=["']application\/json["']\s*>[\s\S]*?<\/script>/i;
  if (!dataRe.test(html)) {
    return { file: relJson, ok: false, stage: 'shell', error: 'Shell missing #lesson-data script tag' };
  }
  html = html.replace(dataRe, () => `<script id="lesson-data" type="application/json">\n${compactJson}\n</script>`);

  const tmpHtml = `${outHtml}.tmp.${process.pid}`;
  fs.writeFileSync(tmpHtml, html, 'utf8');
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      fs.renameSync(tmpHtml, outHtml);
      break;
    } catch (e) {
      if (attempt === 4) {
        try { fs.unlinkSync(tmpHtml); } catch {}
        throw e;
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 80);
    }
  }
  const bytes = Buffer.byteLength(html, 'utf8');

  // 4. Post-pack lint on HTML
  const postLint = runLessonToolLint(outHtml);
  if (!postLint.ok) {
    return { file: relHtml, ok: false, stage: 'post-lint', bytes, error: postLint.output };
  }
  if (bytes > 260 * 1024) {
    return { file: relHtml, ok: false, stage: 'size', bytes, error: `Size ${(bytes / 1024).toFixed(1)} KB > 260 KB` };
  }

  return { file: relHtml, ok: true, bytes, metas: fsaMetas.length };
}

function collectFiles(args) {
  const files = [];
  const fIdx = args.indexOf('--file');
  const tIdx = args.indexOf('--track');
  if (fIdx !== -1 && args[fIdx + 1]) {
    files.push(path.resolve(ROOT, args[fIdx + 1]));
  } else if (tIdx !== -1 && args[tIdx + 1]) {
    const tDir = path.join(LEARN_DIR, args[tIdx + 1]);
    for (const f of fs.readdirSync(tDir).sort()) {
      if (f.endsWith('.lesson.json')) files.push(path.join(tDir, f));
    }
  } else if (args.includes('--all')) {
    for (const t of TRACKS) {
      const tDir = path.join(LEARN_DIR, t);
      for (const f of fs.readdirSync(tDir).sort()) {
        if (f.endsWith('.lesson.json')) files.push(path.join(tDir, f));
      }
    }
  }
  return files;
}

const files = collectFiles(process.argv.slice(2));
if (!files.length) {
  console.error('Usage: node scripts/pack-v4-lessons.mjs [--track <name> | --file <path> | --all]');
  process.exit(1);
}

const shellTemplate = fs.readFileSync(SHELL_PATH, 'utf8');
let pass = 0;
let fail = 0;

for (const fp of files) {
  const res = packOne(fp, shellTemplate);
  if (res.ok) {
    pass++;
    console.log(`PASS  ${res.file} (${(res.bytes / 1024).toFixed(1)} KB, ${res.metas} metas)`);
  } else {
    fail++;
    console.error(`FAIL  ${res.file} [${res.stage}]: ${res.error}`);
  }
}

console.log(`\nPack Summary: ${pass} passed, ${fail} failed (total ${files.length})`);
process.exit(fail ? 1 : 0);
