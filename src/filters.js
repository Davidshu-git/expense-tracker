export const ALL_CATEGORIES = '全部';

/**
 * 按分类和关键字筛选记录。
 * 关键字同时匹配说明和分类，忽略大小写与首尾空格。
 */
export function filterExpenses(expenses, { category = ALL_CATEGORIES, keyword = '' } = {}) {
  const needle = keyword.trim().toLowerCase();

  return expenses.filter((item) => {
    if (category !== ALL_CATEGORIES && item.category !== category) return false;
    if (!needle) return true;
    return (
      item.note.toLowerCase().includes(needle) || item.category.toLowerCase().includes(needle)
    );
  });
}

/** 按日期倒序排列，同一天的按录入顺序保持稳定 */
export function sortByDateDesc(expenses) {
  return [...expenses].sort((a, b) => b.date.localeCompare(a.date));
}
