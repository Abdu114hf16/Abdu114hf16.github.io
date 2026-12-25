import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SAMPLE_ROWS, validateSample } from '../src/data/pipelineDemo.ts';

test('the sample reconciles every input to an accepted or rejected record', () => {
  const result = validateSample(SAMPLE_ROWS);
  assert.equal(result.accepted.length, 4);
  assert.equal(result.duplicates, 1);
  assert.equal(result.incomplete, 1);
  assert.equal(result.accepted.length + result.duplicates + result.incomplete, SAMPLE_ROWS.length);
  assert.equal(SAMPLE_ROWS.length, 6);
});

test('order-item grain accepts multiple distinct items from the same order', () => {
  const result = validateSample([
    { orderId: 'A1', item: 1, product: 'keyboard', amount: 20 },
    { orderId: 'A1', item: 2, product: 'mouse', amount: 10 },
    { orderId: 'A1', item: 1, product: 'keyboard', amount: 20 },
  ]);
  assert.equal(result.accepted.length, 2);
  assert.equal(result.duplicates, 1);
});

test('invalid records do not claim the key of a later valid record', () => {
  const result = validateSample([
    { orderId: 'A1', item: 1, product: null, amount: 10 },
    { orderId: 'A1', item: 1, product: 'mouse', amount: 10 },
    { orderId: 'A2', item: 1, product: 'cable', amount: -1 },
    { orderId: 'A3', item: 1, product: 'cable', amount: Number.NaN },
  ]);
  assert.equal(result.accepted.length, 1);
  assert.equal(result.incomplete, 3);
  assert.equal(result.duplicates, 0);
});
