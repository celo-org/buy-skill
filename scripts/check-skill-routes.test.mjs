import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { gatewayPaths, judge, markdownFiles, summary } from './check-skill-routes.mjs';

const catalog = {
  capabilities: [
    { id: 'x.posts.search', url: 'https://gateway.usebuy.ai/v1/social/x/posts/search', available: true },
    { id: 'cencori.v1.chat.completions', url: 'https://gateway.usebuy.ai/cencori/v1/chat/completions', available: false },
    { id: 'chainstack.celo', url: 'https://gateway.usebuy.ai/chainstack/celo', available: true },
  ],
};

describe('gatewayPaths', () => {
  it('reads each gateway path once, without punctuation, trailing slash or other hosts', () => {
    const text = [
      'POST https://gateway.usebuy.ai/v1/social/x/posts/search.',
      '`https://gateway.usebuy.ai/v1/social/x/posts/search`',
      'see https://gateway.usebuy.ai/sqd/datasets/ and https://gateway.usebuy.ai/sqd.',
      '(https://gateway.usebuy.ai/chainstack/celo)',
      'https://usebuy.ai/google/catalog https://gateway.usebuy.ai',
    ].join('\n');
    assert.deepEqual(gatewayPaths(text), [
      '/chainstack/celo',
      '/sqd',
      '/sqd/datasets',
      '/v1/social/x/posts/search',
    ]);
  });
});

describe('judge', () => {
  it('passes an available catalog route and fails one that is switched off', () => {
    const results = judge(['/v1/social/x/posts/search', '/cencori/v1/chat/completions'], catalog);
    assert.deepEqual(results.map((r) => r.result), ['pass', 'fail']);
    assert.match(results[1].detail, /cencori\.v1\.chat\.completions.*not available/);
  });

  it('fails a catalog route whose available flag is missing', () => {
    const results = judge(['/a'], { capabilities: [{ id: 'a', url: 'https://gateway.usebuy.ai/a' }] });
    assert.equal(results[0].result, 'fail');
  });

  it('checks the free GETs by status, and fails one with no answer', () => {
    const status = new Map([['/v1/catalog', 200], ['/vast/catalog', 404]]);
    const results = judge(['/v1/catalog', '/vast/catalog', '/sqd/datasets'], catalog, status);
    assert.deepEqual(results.map((r) => r.result), ['pass', 'fail', 'fail']);
    assert.match(results[1].detail, /404/);
  });

  it('skips a path it has no rule for, rather than passing it', () => {
    const [r] = judge(['/sqd/datasets/base-mainnet/stream'], catalog);
    assert.equal(r.result, 'skip');
  });

  it('a catalog without capabilities skips every non-free path', () => {
    assert.deepEqual(judge(['/x'], {}).map((r) => r.result), ['skip']);
  });
});

describe('summary', () => {
  it('names every route with its result', () => {
    const text = summary(judge(['/chainstack/celo'], catalog));
    assert.match(text, /\| pass \| `\/chainstack\/celo` \|/);
  });
});

describe('the skills in this repository', () => {
  it('name the X search route, so the check covers the worked example', () => {
    const files = [...markdownFiles(['skills']), 'README.md'];
    const paths = gatewayPaths(files.map((f) => readFileSync(f, 'utf8')).join('\n'));
    assert.ok(paths.includes('/v1/social/x/posts/search'), paths.join(', '));
  });
});
