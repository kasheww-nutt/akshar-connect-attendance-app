import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDateDisplay, formatDateTimeDisplay } from '../utils/dateUtils.ts';

test('formats valid dates and leap days', () => {
  assert.equal(formatDateDisplay('2024-02-29'), '29 Feb 2024');
});

test('preserves malformed or impossible dates instead of rolling them over', () => {
  for (const value of ['2023-02-29', '2024-13-01', '2024-00-01', '2024-2-01', 'nonsense']) {
    assert.equal(formatDateDisplay(value), value);
  }
});

test('preserves invalid date-times', () => {
  assert.equal(formatDateTimeDisplay('bad timestamp'), 'bad timestamp');
});
