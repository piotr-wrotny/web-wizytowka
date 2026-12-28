import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { industryPages } from '../src/content/industries.js';
import { site } from '../src/content/site.js';

const amount = text => Number(text.replace(/[^0-9]/g, ''));
const drawing = name => existsSync(new URL(`../public/uslugi/${name}.svg`, import.meta.url));

test('the two parts of the price add up to the price of the audit', () => {
  const { cost } = site.audit;
  const parts = cost.path.map(field => field.amount).filter(text => text.endsWith('zł')).map(amount);
  assert.equal(parts.length, 2);
  assert.equal(parts[0] + parts[1], amount(cost.amount));
});

test('every question on a board has its drawing', () => {
  const names = [...site.audit.questions.items, ...industryPages.flatMap(page => page.questions.items)].map(item => item[2]);
  assert.ok(names.length >= 9);
  for (const name of names) assert.ok(drawing(name), name);
});

test('the old price is gone', () => {
  assert.doesNotMatch(JSON.stringify([site, industryPages]), /9\s?850/);
});
