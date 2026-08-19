import assert from 'node:assert/strict';
import test from 'node:test';

import { ALL_CATEGORIES, filterExpenses, sortByDateDesc } from '../src/filters.js';

const expenses = [
  { id: '1', date: '2026-08-01', category: '餐饮', note: '超市采购', amount: 218.4 },
  { id: '2', date: '2026-08-03', category: '交通', note: '地铁充值', amount: 100 },
  { id: '3', date: '2026-08-02', category: '餐饮', note: '周末火锅', amount: 186.5 },
];

test('默认返回全部记录', () => {
  assert.equal(filterExpenses(expenses).length, 3);
});

test('按分类筛选', () => {
  const result = filterExpenses(expenses, { category: '餐饮' });
  assert.deepEqual(
    result.map((item) => item.id),
    ['1', '3'],
  );
});

test('关键字同时匹配说明和分类', () => {
  assert.equal(filterExpenses(expenses, { keyword: '火锅' }).length, 1);
  assert.equal(filterExpenses(expenses, { keyword: ' 交通 ' }).length, 1);
});

test('分类与关键字同时生效', () => {
  const result = filterExpenses(expenses, { category: '餐饮', keyword: '超市' });
  assert.deepEqual(
    result.map((item) => item.id),
    ['1'],
  );
});

test('按日期倒序排列且不修改原数组', () => {
  const sorted = sortByDateDesc(expenses);
  assert.deepEqual(
    sorted.map((item) => item.id),
    ['2', '3', '1'],
  );
  assert.equal(expenses[0].id, '1');
});

test('全部分类常量可直接传入', () => {
  assert.equal(filterExpenses(expenses, { category: ALL_CATEGORIES }).length, 3);
});
