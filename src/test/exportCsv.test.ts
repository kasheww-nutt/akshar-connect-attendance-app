import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeCsvCell } from '../utils/exportCsv.ts';

test('quotes CSV values and doubles embedded quotes', () => {
  assert.equal(escapeCsvCell('hello, "world"'), '"hello, ""world"""');
  assert.equal(escapeCsvCell(null), '""');
});

test('neutralizes formulas with leading whitespace or control characters', () => {
  for (const value of ['=1+1', '  =1+1', '\n@cmd', '\ttext', '-1']) {
    assert.ok(escapeCsvCell(value).startsWith('"\''), value);
  }
});
