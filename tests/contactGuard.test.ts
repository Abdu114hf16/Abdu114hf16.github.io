import assert from 'node:assert/strict';
import { test } from 'node:test';
import { looksAutomated } from '../src/pages/contactGuard.ts';

/**
 * The contact form is the site's only conversion surface, so a guard that is
 * too eager costs more than the spam it stops. These pin both halves of that
 * trade: what must be blocked, and what must never be.
 */

test('a filled honeypot is always automated, however long the visit took', () => {
  assert.equal(looksAutomated('anything', 60_000), true);
  assert.equal(looksAutomated(' ', 60_000), true);
});

test('a submission faster than a human can type is automated', () => {
  assert.equal(looksAutomated('', 0), true);
  assert.equal(looksAutomated('', 2_999), true);
});

test('a real sender with an empty honeypot gets through', () => {
  assert.equal(looksAutomated('', 3_000), false);
  assert.equal(looksAutomated('', 45_000), false);
});

test('the threshold is not so high that a fast typist is blocked', () => {
  // Four short fields in ten seconds is brisk but ordinary. If this ever fails,
  // the guard has started rejecting people rather than scripts.
  assert.equal(looksAutomated('', 10_000), false);
});
