import test from 'node:test';
import assert from 'node:assert/strict';
import { events, summarize } from './report.mjs';

test('late and repeated updates cannot revive refunded orders', () => {
  const result = summarize([...events].reverse().concat(events));
  assert.equal(result.rows.length, 5);
  assert.equal(result.total, 2599);
});
test('filter on the latest store assignment', () => {
  assert.equal(summarize(events, 'River').total, 499);
  assert.equal(summarize(events, 'Market').total, 2100);
  assert.equal(summarize(events, 'Unknown').rows.length, 0);
});
test('reject conflicting revisions and fractional cents', () => {
  assert.throws(() => summarize([...events, ['01', 1, 'Market', 'paid', 1290]]), /Conflicting/);
  assert.throws(() => summarize([['01', 1, 'Market', 'paid', 1.5]]), TypeError);
});
