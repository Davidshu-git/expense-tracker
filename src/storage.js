const KEY = 'expense-tracker:expenses';

export function loadExpenses() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveExpenses(expenses) {
  try {
    localStorage.setItem(KEY, JSON.stringify(expenses));
  } catch {
    // 隐私模式下 localStorage 可能不可写，此时只保留本次会话的数据
  }
}

export function clearExpenses() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 同上
  }
}
