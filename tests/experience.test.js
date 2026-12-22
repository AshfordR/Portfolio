import assert from 'node:assert/strict';
import test from 'node:test';
import { getCompletedYears } from '../src/utils/experience.js';

test('counts full years only after the anniversary', () => {
  const startDate = new Date(2024, 11, 1);

  assert.equal(getCompletedYears(startDate, new Date(2026, 11, 1)), 2);
  assert.equal(getCompletedYears(startDate, new Date(2026, 10, 30)), 1);
});

test('does not report negative experience before the start date', () => {
  const startDate = new Date(2024, 11, 1);

  assert.equal(getCompletedYears(startDate, new Date(2024, 10, 30)), 0);
});
