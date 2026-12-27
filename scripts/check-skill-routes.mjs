/**
 * Checks that every buy gateway route a skill or the README names is one the
 * deployed gateway will actually serve today.
 *
 * The skills send agents to specific routes. When the gateway switches one off
 * (a provider changed its price and the route waits for review, or a partner is
 * down), the skill keeps pointing at it, and an agent following it gets a 404
 * or a 503 with no hint why. The gateway already says which routes are on:
 * `GET /v1/catalog` is free and lists every paid route with `available`.
 *
 * For each `https://gateway.usebuy.ai/...` URL in the skills and README:
 * - a paid route in the catalog fails the check unless `available` is true;
 * - a free route the skills tell agents to GET (FREE_GETS) fails unless it
 *   answers 200;
 * - anything else (a dataset path, a template with a placeholder) is listed as
 *   not checked, so a new kind of route is visible rather than silently passed.
 *
 * It signs nothing and pays nothing: one catalog request and one GET per free
 * route.
 *
 * Usage: node scripts/check-skill-routes.mjs
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const GATEWAY = 'https://gateway.usebuy.ai';
export const CATALOG = `${GATEWAY}/v1/catalog`;
/** Free routes the skills document as a plain GET that should answer 200. */
export const FREE_GETS = new Set(['/v1/catalog', '/vast/catalog', '/sqd/datasets']);

/** Every gateway path named in the text, without trailing punctuation or query. */
export function gatewayPaths(text) {
  const paths = new Set();
  for (const [url] of String(text).matchAll(/https:\/\/gateway\.usebuy\.ai(?:\/[A-Za-z0-9._~\/:%<>{}-]*)?/g)) {
    let path = url.slice(GATEWAY.length).replace(/[.:,)]+$/, '').replace(/\/+$/, '');
    if (path === '') continue;
    paths.add(path);
  }
  return [...paths].sort();
}

/**
 * Sorts each path into a result. `catalog` is the parsed `/v1/catalog`;
 * `status` maps a free path to the HTTP status its GET returned.
 */
export function judge(paths, catalog, status = new Map()) {
  const byPath = new Map();
  for (const cap of catalog?.capabilities ?? []) {
    try {
      byPath.set(new URL(cap.url).pathname.replace(/\/+$/, ''), cap);
    } catch {
      // A capability without a usable URL cannot be named by a skill.
    }
  }
  return paths.map((path) => {
    const cap = byPath.get(path);
    if (cap) {
      return cap.available === true
        ? { path, result: 'pass', detail: `\`${cap.id}\` is available` }
        : { path, result: 'fail', detail: `\`${cap.id}\` is in the catalog but not available` };
    }
    if (FREE_GETS.has(path)) {
      const code = status.get(path);
      return code === 200
        ? { path, result: 'pass', detail: 'free GET answers 200' }
        : { path, result: 'fail', detail: `free GET answers ${code ?? 'nothing'}` };
    }
    return { path, result: 'skip', detail: 'not a catalog route or a known free GET; not checked' };
  });
}

/** Markdown files under the given roots, recursively. */
export function markdownFiles(roots) {
  const out = [];
  const walk = (p) => {
    if (statSync(p).isDirectory()) {
      for (const name of readdirSync(p)) walk(join(p, name));
    } else if (p.endsWith('.md')) {
      out.push(p);
    }
  };
  for (const root of roots) walk(root);
  return out.sort();
}

export function summary(results) {
  const rows = results.map((r) => `| ${r.result} | \`${r.path}\` | ${r.detail} |`);
  return [
    '### Skill routes',
    '',
    'Every buy gateway route the skills and README name, against the live catalog. Nothing was signed or paid.',
    '',
    '| Result | Route | What the check found |',
    '|---|---|---|',
    ...rows,
    '',
  ].join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const files = [...markdownFiles(['skills']), 'README.md'];
  const paths = gatewayPaths(files.map((f) => readFileSync(f, 'utf8')).join('\n'));

  const res = await fetch(CATALOG, { headers: { accept: 'application/json' } });
  if (!res.ok) {
    console.error(`GET ${CATALOG} returned ${res.status}; cannot check the skills' routes.`);
    process.exit(1);
  }
  const catalog = await res.json();

  const status = new Map();
  for (const path of paths.filter((p) => FREE_GETS.has(p))) {
    try {
      status.set(path, (await fetch(`${GATEWAY}${path}`, { redirect: 'manual' })).status);
    } catch {
      status.set(path, undefined);
    }
  }

  const results = judge(paths, catalog, status);
  const text = summary(results);
  process.stdout.write(text);
  if (process.env.GITHUB_STEP_SUMMARY) {
    const { appendFileSync } = await import('node:fs');
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  }
  const failed = results.filter((r) => r.result === 'fail');
  for (const r of failed) console.log(`::error::${r.path}: ${r.detail}`);
  process.exit(failed.length > 0 ? 1 : 0);
}
