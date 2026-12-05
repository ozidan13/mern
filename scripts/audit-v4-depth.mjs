#!/usr/bin/env node
/**
 * scripts/audit-v4-depth.mjs
 * Zero-to-Hero Pedagogical Depth + v4.0 Blueprint 3D Integrity Auditor
 *
 * Usage:
 *   node scripts/audit-v4-depth.mjs --track foundations
 *   node scripts/audit-v4-depth.mjs --file learn/foundations/how-web-works.lesson.json
 *   node scripts/audit-v4-depth.mjs --all
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LEARN_DIR = path.join(ROOT, 'learn');
const TRACKS = ['foundations', 'react', 'nodejs', 'express', 'mongodb', 'postgresql', 'prisma', 'architecture'];
const ALL_9_TYPES = ['explore', 'choice', 'slot', 'buckets', 'order', 'bughunt', 'match', 'patch', 'trace'];
const BANNED_MSA = ['قم ب', 'يُرجى', 'يرجى ', 'حاول مرة أخرى', 'إجابة خاطئة'];

function stripMarkers(s) {
  return String(s || '')
    .replace(/\[\[(?:[^|\]]+\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\[\[(\d+)\]\]/g, '____');
}

function hasHtmlTag(s) {
  return /<\/?(?:bdi|strong|em|code|span|div|p|br|a|ul|ol|li|b|i)\b[^>]*>/i.test(String(s || ''));
}

function auditLesson(jsonPath, checkHtml = true) {
  const rel = path.relative(ROOT, jsonPath);
  const errors = [];
  const warnings = [];

  const raw = fs.readFileSync(jsonPath, 'utf8');
  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    return { rel, errors: [`Invalid JSON: ${e.message}`], warnings: [], stats: {} };
  }

  const levels = Array.isArray(data.levels) ? data.levels : [];
  if (levels.length !== 6) errors.push(`Expected 6 levels (5 teach + 1 boss), found ${levels.length}`);

  const teachLevels = levels.filter(l => !l.boss);
  const bossLevels = levels.filter(l => l.boss);
  if (bossLevels.length !== 1) errors.push(`Expected exactly 1 boss level, found ${bossLevels.length}`);

  // Zero-assumption L1 onboarding check
  const l1Doc0 = levels[0]?.docs?.[0];
  if (!l1Doc0) {
    errors.push('Missing levels[0].docs[0] zero-assumption onboarding tab');
  } else {
    if (!Array.isArray(l1Doc0.body) || l1Doc0.body.length < 2) {
      warnings.push('levels[0].docs[0].body should have >= 2 intuitive onboarding paragraphs');
    }
    if (!l1Doc0.callout?.text) {
      warnings.push('levels[0].docs[0] should include an analogy/mental-model callout for first-time learners');
    }
  }

  let totalDocs = 0;
  let totalStages = 0;
  let totalScenes = 0;
  let totalInspects = 0;
  const usedTypes = new Set();

  levels.forEach((lv, li) => {
    if (typeof lv.num !== 'number' || !Number.isInteger(lv.num)) {
      errors.push(`levels[${li}].num must be an integer (got ${JSON.stringify(lv.num)})`);
    }
    const docs = Array.isArray(lv.docs) ? lv.docs : [];
    if (!lv.boss && docs.length < 2) {
      errors.push(`levels[${li}] (${lv.id}) has only ${docs.length} doc tab(s) — minimum 2 required for zero-to-hero depth`);
    }
    totalDocs += docs.length;

    docs.forEach((doc, di) => {
      if (doc.code) {
        const lines = stripMarkers(doc.code).split('\n');
        const longLine = lines.find(l => l.length > 68);
        if (longLine) warnings.push(`levels[${li}].docs[${di}].code has line > 68 chars (${longLine.length}): ${longLine.slice(0, 40)}...`);
        // Check no inner ] inside [[id|...]]
        for (const m of String(doc.code).matchAll(/\[\[(\d+|ok)\|([^\]]*)\]/g)) {
          if (m[0].slice(-2) === ']]') continue;
        }
        if (/\[\[(?:\d+|ok)\|[^\]]*\[[^\]]*\]/.test(doc.code)) {
          errors.push(`levels[${li}].docs[${di}].code has inner [...] inside [[id|...]] marker`);
        }
      }
      if (doc.scene) {
        totalScenes++;
        const sc = doc.scene;
        if (!Array.isArray(sc.nodes) || sc.nodes.length < 4) {
          errors.push(`levels[${li}].docs[${di}].scene needs >= 4 isometric nodes (found ${sc.nodes?.length || 0})`);
        }
        if (!Array.isArray(sc.steps) || sc.steps.length < 4) {
          errors.push(`levels[${li}].docs[${di}].scene needs >= 4 narrated steps (found ${sc.steps?.length || 0})`);
        }
        let sceneInspects = 0;
        let hasCodeSync = false;
        for (const [si, stp] of (sc.steps || []).entries()) {
          if (hasHtmlTag(stp.title)) errors.push(`levels[${li}].docs[${di}].scene.steps[${si}].title contains HTML tags (plain text only)`);
          if (stp.codeLine !== undefined) hasCodeSync = true;
          if (stp.inspect) {
            sceneInspects++;
            totalInspects++;
            if (!stp.inspect.summary || !Array.isArray(stp.inspect.segments) || !Array.isArray(stp.inspect.layers) || !stp.inspect.raw) {
              errors.push(`levels[${li}].docs[${di}].scene.steps[${si}].inspect missing summary/segments/layers/raw`);
            }
          }
        }
        if (sceneInspects < 1) {
          errors.push(`levels[${li}].docs[${di}].scene needs >= 1 Forensic inspect step`);
        }
        if (doc.code && !hasCodeSync) {
          warnings.push(`levels[${li}].docs[${di}].scene paired with code should set codeLine on key steps`);
        }
      }
    });

    const stages = Array.isArray(lv.stages) ? lv.stages : [];
    totalStages += stages.length;
    stages.forEach((st, si) => {
      usedTypes.add(st.type);
      const escapedFields = [
        ['prompt', st.prompt],
        ['coach', st.coach],
        ['hint', st.hint],
        ['why', st.why]
      ];
      for (const [fn, fv] of escapedFields) {
        if (hasHtmlTag(fv)) errors.push(`levels[${li}].stages[${si}].${fn} contains HTML/<bdi> tag in escaped field`);
      }
      if (st.code) {
        const lines = stripMarkers(st.code).split('\n');
        const longLine = lines.find(l => l.length > 68);
        if (longLine) warnings.push(`levels[${li}].stages[${si}].code has line > 68 chars (${longLine.length})`);
        if (/\[\[(?:\d+|ok)\|[^\]]*\[[^\]]*\]/.test(st.code)) {
          errors.push(`levels[${li}].stages[${si}].code has inner [...] inside [[id|...]] marker`);
        }
      }
      if (st.type === 'choice') {
        (st.options || []).forEach((o, oi) => {
          if (hasHtmlTag(o.t)) errors.push(`levels[${li}].stages[${si}].options[${oi}].t contains HTML tag`);
          if (hasHtmlTag(o.why)) errors.push(`levels[${li}].stages[${si}].options[${oi}].why contains HTML tag`);
        });
      }
      if (st.type === 'slot') {
        for (let i = 0; i < (st.answer || []).length; i++) {
          const count = (String(st.code).match(new RegExp(`\\[\\[${i}\\]\\]`, 'g')) || []).length;
          if (count !== 1) errors.push(`levels[${li}].stages[${si}] slot [[${i}]] count=${count} (must be exactly 1)`);
        }
      }
      if (st.type === 'patch') {
        if (!st.solution) errors.push(`levels[${li}].stages[${si}] patch missing solution`);
        else {
          for (const [ci, ck] of (st.checks || []).entries()) {
            if (ck.regex && !new RegExp(ck.regex, ck.flags || 'i').test(st.solution)) {
              errors.push(`levels[${li}].stages[${si}] patch.solution fails checks[${ci}] regex`);
            }
            if (ck.notRegex && new RegExp(ck.notRegex, ck.flags || 'i').test(st.solution)) {
              errors.push(`levels[${li}].stages[${si}] patch.solution fails checks[${ci}] notRegex`);
            }
          }
        }
      }
      if (st.type === 'trace') {
        (st.nodes || []).forEach((nd, ni) => {
          if (hasHtmlTag(nd.why)) errors.push(`levels[${li}].stages[${si}].nodes[${ni}].why contains HTML tag`);
        });
      }
    });
  });

  if (totalStages < 18) errors.push(`Total stages ${totalStages} < 18 minimum`);
  if (totalScenes < 2) errors.push(`Total 3D scenes ${totalScenes} < 2 minimum`);

  const missingTypes = ALL_9_TYPES.filter(t => !usedTypes.has(t));
  if (missingTypes.length > 0) {
    errors.push(`Missing game mechanics (${usedTypes.size}/9): ${missingTypes.join(', ')}`);
  }

  if (!Array.isArray(data.recall) || data.recall.length < 8) {
    errors.push(`Expected >= 8 recall flashcards, found ${data.recall?.length || 0}`);
  } else {
    data.recall.forEach((r, ri) => {
      if (hasHtmlTag(r.q) || hasHtmlTag(r.a)) errors.push(`recall[${ri}] contains HTML/<bdi> tag in escaped field`);
    });
  }
  if (!Array.isArray(data.summary) || data.summary.length < 5) {
    errors.push(`Expected >= 5 summary bullets, found ${data.summary?.length || 0}`);
  } else {
    data.summary.forEach((s, si) => {
      if (hasHtmlTag(s)) errors.push(`summary[${si}] contains HTML/<bdi> tag in escaped field`);
    });
  }

  for (const msa of BANNED_MSA) {
    if (raw.includes(msa)) warnings.push(`Banned MSA phrase "${msa}" found in JSON`);
  }

  // Packed HTML parity & budget check
  const htmlPath = jsonPath.replace(/\.lesson\.json$/i, '.html');
  let htmlKB = 0;
  if (checkHtml && fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    const bytes = Buffer.byteLength(html, 'utf8');
    htmlKB = bytes / 1024;
    if (bytes > 260 * 1024) errors.push(`Packed HTML ${htmlKB.toFixed(1)} KB > 260 KB limit`);
    if (!/<html[^>]*lang=["']ar["'][^>]*dir=["']ltr["'][^>]*data-theme=["']dark["']/i.test(html)) {
      errors.push('Packed HTML missing v4.0 <html lang="ar" dir="ltr" ... data-theme="dark">');
    }
    if (html.includes('&amp;amp;')) errors.push('Double-escaped &amp;amp; in packed HTML');
    const fsaCount = (html.match(/<meta\s+name=["']fsa-[^"']+["']/gi) || []).length;
    if (fsaCount < 9) errors.push(`Packed HTML has ${fsaCount} fsa-* meta tags (expected 9)`);

    const m = html.match(/<script\s+id=["']lesson-data["']\s+type=["']application\/json["']\s*>([\s\S]*?)<\/script>/i);
    if (!m) {
      errors.push('Packed HTML missing #lesson-data');
    } else {
      try {
        const embedded = JSON.parse(m[1].replace(/<\\\//g, '</'));
        if (JSON.stringify(embedded) !== JSON.stringify(data)) {
          errors.push('Embedded #lesson-data differs from .lesson.json (possible $ corruption or stale pack)');
        }
      } catch (e) {
        errors.push(`Packed HTML #lesson-data parse error: ${e.message}`);
      }
    }
  } else if (checkHtml) {
    errors.push('Packed .html file does not exist');
  }

  return {
    rel,
    errors,
    warnings,
    stats: {
      levels: levels.length,
      docs: totalDocs,
      stages: totalStages,
      scenes: totalScenes,
      inspects: totalInspects,
      mechanics: usedTypes.size,
      recall: data.recall?.length || 0,
      summary: data.summary?.length || 0,
      htmlKB: htmlKB ? htmlKB.toFixed(1) : '-'
    }
  };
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

const args = process.argv.slice(2);
const checkHtml = !args.includes('--json-only');
const files = collectFiles(args);
if (!files.length) {
  console.error('Usage: node scripts/audit-v4-depth.mjs [--track <name> | --file <path> | --all] [--json-only]');
  process.exit(1);
}

let errCount = 0;
let warnCount = 0;
let passFiles = 0;

for (const fp of files) {
  const res = auditLesson(fp, checkHtml);
  errCount += res.errors.length;
  warnCount += res.warnings.length;
  if (res.errors.length === 0) passFiles++;
  if (res.errors.length || res.warnings.length) {
    console.log(`\n${res.rel} [docs=${res.stats.docs} stages=${res.stats.stages} scenes=${res.stats.scenes} mech=${res.stats.mechanics}/9 size=${res.stats.htmlKB}KB]`);
    res.errors.forEach(e => console.log(`  ERROR: ${e}`));
    res.warnings.forEach(w => console.log(`  WARN:  ${w}`));
  }
}

console.log(`\nDepth Audit: ${passFiles}/${files.length} passed | ${errCount} errors | ${warnCount} warnings`);
process.exit(errCount ? 1 : 0);
