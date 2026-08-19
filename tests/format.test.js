import assert from 'node:assert/strict';
import test from 'node:test';

import { formatDate, formatMoney, formatPercent } from '../src/format.js';

test('金额按两位小数和千分位展示', () => {
  assert.equal(formatMoney(1234.5), '¥1,234.50');
  assert.equal(formatMoney(0), '¥0.00');
});

test('非法金额回落到零', () => {
  assert.equal(formatMoney('abc'), '¥0.00');
  assert.equal(formatMoney(undefined), '¥0.00');
});

test('占比保留一位小数', () => {
  assert.equal(formatPercent(0.1234), '12.3%');
  assert.equal(formatPercent(1), '100.0%');
});

test('日期展示为月日', () => {
  assert.equal(formatDate('2026-08-01'), '08月01日');
  assert.equal(formatDate('not-a-date'), 'not-a-date');
});
