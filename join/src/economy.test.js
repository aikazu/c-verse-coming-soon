// Run: npm run test:join.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { primaryExample, primaryShare, royalty, rp, seedFee } from './economy.js';

test('both primary calculators allow zero sales and at most ten cards per article', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const id of ['p-count', 'ap-count']) {
    const input = html.match(new RegExp(`<input\\b[^>]*\\bid="${id}"[^>]*>`))?.[0];
    assert.ok(input, `Missing quantity control ${id}`);
    assert.match(input, /\bmin="0"/);
    assert.match(input, /\bmax="10"/);
    assert.match(input, /\bstep="1"/);
  }
});

test('later-release primary shares ceil to whole C.Gems for solo and each collaborator', () => {
  assert.deepEqual([30, 31, 50].map((p) => primaryShare(p)), [9, 10, 15]);
  assert.deepEqual([30, 40, 41].map((p) => primaryShare(p, true)), [5, 6, 7]);
});

test('each primary sale pays out the full 30 C.Coin for both stages and both lineups', () => {
  assert.deepEqual(primaryExample({ initial: true, collab: false }), { rate: 100, share: 30, platform: 0 });
  assert.deepEqual(primaryExample({ initial: true, collab: true }), { rate: 50, share: 15, platform: 0 });
  assert.deepEqual(primaryExample({ initial: false, collab: false }), { rate: 30, share: 9, platform: 21 });
  assert.deepEqual(primaryExample({ initial: false, collab: true }), { rate: 15, share: 5, platform: 20 });
});

test('resale royalty ceils to whole C.Gems', () => {
  assert.deepEqual([50, 80, 150].map((p) => royalty(p)), [4, 6, 12]);
  assert.equal(royalty(50, true), 3);
});

test('Seed sale fee is 15% ceiled, or two ceiled 7,5% parts with a collaborator', () => {
  assert.equal(seedFee(100), 15);
  assert.equal(seedFee(55), 9);
  assert.equal(seedFee(100, true), 16);
  assert.equal(seedFee(30, true), 6);
});

test('rupiah uses Indonesian grouping', () => {
  assert.equal(rp(9), 'Rp90.000');
  assert.equal(rp(150), 'Rp1.500.000');
});
