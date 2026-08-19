const MONEY = new Intl.NumberFormat('zh-CN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 金额格式化：1234.5 -> "¥1,234.50" */
export function formatMoney(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '¥0.00';
  return `¥${MONEY.format(value)}`;
}

/** 百分比格式化：0.1234 -> "12.3%" */
export function formatPercent(ratio) {
  const value = Number(ratio);
  if (!Number.isFinite(value)) return '0.0%';
  return `${(value * 100).toFixed(1)}%`;
}

/** 日期格式化：'2026-08-01' -> "08月01日" */
export function formatDate(date) {
  const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(String(date));
  if (!match) return String(date);
  const [, month, day] = match;
  return `${month}月${day}日`;
}
