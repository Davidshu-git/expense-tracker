import { CATEGORIES, SAMPLE_EXPENSES } from './data.js';
import { ALL_CATEGORIES, filterExpenses, sortByDateDesc } from './filters.js';
import { formatDate, formatMoney, formatPercent } from './format.js';
import { averageAmount, categoryBreakdown, largestExpense, totalAmount } from './stats.js';
import { clearExpenses, loadExpenses, saveExpenses } from './storage.js';

const el = {
  summary: document.getElementById('summary'),
  breakdown: document.getElementById('breakdown'),
  rows: document.getElementById('rows'),
  empty: document.getElementById('empty'),
  keyword: document.getElementById('keyword'),
  category: document.getElementById('category'),
  form: document.getElementById('entry-form'),
  formDate: document.getElementById('form-date'),
  formCategory: document.getElementById('form-category'),
  formNote: document.getElementById('form-note'),
  formAmount: document.getElementById('form-amount'),
  toggleForm: document.getElementById('toggle-form'),
  cancelForm: document.getElementById('cancel-form'),
  resetData: document.getElementById('reset-data'),
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.querySelector('#theme-toggle .theme-icon'),
  themeLabel: document.querySelector('#theme-toggle .theme-label'),
};

const state = {
  expenses: loadExpenses() ?? SAMPLE_EXPENSES,
  keyword: '',
  category: ALL_CATEGORIES,
};

function fillOptions(select, options) {
  select.replaceChildren(
    ...options.map((value) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      return option;
    }),
  );
}

function renderSummary(visible) {
  const largest = largestExpense(visible);
  const cards = [
    { label: '合计支出', value: formatMoney(totalAmount(visible)) },
    { label: '记录笔数', value: `${visible.length} 笔` },
    { label: '平均每笔', value: formatMoney(averageAmount(visible)) },
    { label: '最大单笔', value: largest ? formatMoney(largest.amount) : '—' },
  ];

  el.summary.replaceChildren(
    ...cards.map(({ label, value }) => {
      const card = document.createElement('div');
      card.className = 'summary-card';
      card.innerHTML = `<span class="summary-label"></span><strong class="summary-value"></strong>`;
      card.querySelector('.summary-label').textContent = label;
      card.querySelector('.summary-value').textContent = value;
      return card;
    }),
  );
}

function renderBreakdown(visible) {
  const rows = categoryBreakdown(visible);

  el.breakdown.replaceChildren(
    ...rows.map(({ category, subtotal, share }) => {
      const li = document.createElement('li');
      li.className = 'breakdown-item';
      li.innerHTML = `
        <span class="breakdown-name"></span>
        <span class="bar"><span class="bar-fill"></span></span>
        <span class="breakdown-value"></span>
        <span class="breakdown-share"></span>
      `;
      li.querySelector('.breakdown-name').textContent = category;
      li.querySelector('.bar-fill').style.width = `${Math.min(share, 1) * 100}%`;
      li.querySelector('.breakdown-value').textContent = formatMoney(subtotal);
      li.querySelector('.breakdown-share').textContent = formatPercent(share);
      return li;
    }),
  );
}

function renderRows(visible) {
  el.empty.hidden = visible.length > 0;

  el.rows.replaceChildren(
    ...visible.map((item) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="cell-date"></td>
        <td><span class="tag"></span></td>
        <td class="cell-note"></td>
        <td class="align-right cell-amount"></td>
        <td class="align-right"><button type="button" class="link-btn">删除</button></td>
      `;
      tr.querySelector('.cell-date').textContent = formatDate(item.date);
      const tag = tr.querySelector('.tag');
      tag.textContent = item.category;
      tag.dataset.category = item.category;
      tr.querySelector('.cell-note').textContent = item.note;
      tr.querySelector('.cell-amount').textContent = formatMoney(item.amount);
      tr.querySelector('.link-btn').addEventListener('click', () => removeExpense(item.id));
      return tr;
    }),
  );
}

function render() {
  const visible = sortByDateDesc(
    filterExpenses(state.expenses, { category: state.category, keyword: state.keyword }),
  );

  renderSummary(visible);
  renderBreakdown(visible);
  renderRows(visible);
}

function persist() {
  saveExpenses(state.expenses);
  render();
}

function removeExpense(id) {
  state.expenses = state.expenses.filter((item) => item.id !== id);
  persist();
}

function addExpense(event) {
  event.preventDefault();

  const amount = Number(el.formAmount.value);
  if (!Number.isFinite(amount) || amount <= 0) return;

  state.expenses = [
    ...state.expenses,
    {
      id: `e-${Date.now()}`,
      date: el.formDate.value,
      category: el.formCategory.value,
      note: el.formNote.value.trim(),
      amount,
    },
  ];

  el.form.reset();
  el.form.hidden = true;
  resetFormDefaults();
  persist();
}

function resetFormDefaults() {
  el.formDate.value = new Date().toISOString().slice(0, 10);
  el.formCategory.value = CATEGORIES[0];
}

const THEME_KEY = 'expense-tracker-theme';

function getStoredTheme() {
  return localStorage.getItem(THEME_KEY);
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  el.themeIcon.textContent = isDark ? '☀️' : '🌙';
  el.themeLabel.textContent = isDark ? '浅色' : '深色';
  el.themeToggle.setAttribute('aria-label', isDark ? '切换到浅色模式' : '切换到深色模式');
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

function init() {
  applyTheme(getStoredTheme() ?? getSystemTheme());

  fillOptions(el.category, [ALL_CATEGORIES, ...CATEGORIES]);
  fillOptions(el.formCategory, CATEGORIES);
  resetFormDefaults();

  el.keyword.addEventListener('input', () => {
    state.keyword = el.keyword.value;
    render();
  });

  el.category.addEventListener('change', () => {
    state.category = el.category.value;
    render();
  });

  el.toggleForm.addEventListener('click', () => {
    el.form.hidden = !el.form.hidden;
    if (!el.form.hidden) el.formNote.focus();
  });

  el.cancelForm.addEventListener('click', () => {
    el.form.reset();
    el.form.hidden = true;
    resetFormDefaults();
  });

  el.form.addEventListener('submit', addExpense);

  el.resetData.addEventListener('click', () => {
    clearExpenses();
    state.expenses = SAMPLE_EXPENSES;
    render();
  });

  el.themeToggle.addEventListener('click', toggleTheme);

  render();
}

init();
