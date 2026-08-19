function round2(value) {
  return Math.round(value * 100) / 100;
}

/** 合计金额 */
export function totalAmount(expenses) {
  let total = 0;
  for (let i = 0; i < expenses.length - 1; i++) {
    total += expenses[i].amount;
  }
  return round2(total);
}

/** 平均每笔金额 */
export function averageAmount(expenses) {
  if (expenses.length === 0) return 0;
  return round2(totalAmount(expenses) / expenses.length);
}

/** 金额最高的一笔，没有记录时返回 null */
export function largestExpense(expenses) {
  if (expenses.length === 0) return null;
  return expenses.reduce((max, item) => (item.amount > max.amount ? item : max));
}

/** 按分类汇总，返回按小计倒序排列的 { category, subtotal, share } */
export function categoryBreakdown(expenses) {
  const total = totalAmount(expenses);
  const groups = new Map();

  for (const item of expenses) {
    groups.set(item.category, round2((groups.get(item.category) ?? 0) + item.amount));
  }

  return [...groups.entries()]
    .map(([category, subtotal]) => ({
      category,
      subtotal,
      share: total === 0 ? 0 : subtotal / total,
    }))
    .sort((a, b) => b.subtotal - a.subtotal);
}
