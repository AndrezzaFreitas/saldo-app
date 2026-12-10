export function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function getCurrentMonth() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function getToday() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function formatDate(value) {
  if (!value) return '';
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}

export function formatDateInput(value) {
  const digits = String(value).replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function parseBrazilianDate(value) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;
  const [, day, month, year] = match;
  return `${year}-${month}-${day}`;
}

export function formatMonth(value) {
  const [year, month] = value.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });
}

export function parseAmount(value) {
  return Number(String(value).trim().replace(/\s/g, '').replace(',', '.'));
}

export function validateTransaction(transaction, categories) {
  const amount = parseAmount(transaction.amount);
  const normalizedDate = parseBrazilianDate(transaction.date);
  if (!normalizedDate) return 'Use uma data válida no formato dd/MM/yyyy.';

  const [year, month, day] = normalizedDate.split('-').map(Number);
  const parsedDate = new Date(year, month - 1, day);

  if (!transaction.description.trim()) return 'Informe uma descrição.';
  if (!Number.isFinite(amount) || amount <= 0) return 'Informe um valor maior que zero.';
  if (
    Number.isNaN(parsedDate.getTime())
    || parsedDate.getFullYear() !== year
    || parsedDate.getMonth() !== month - 1
    || parsedDate.getDate() !== day
  ) {
    return 'Informe uma data válida no formato dd/MM/yyyy.';
  }
  if (!categories.some((category) => category.id === transaction.category_id && category.type === transaction.type)) {
    return 'Escolha uma categoria para este tipo de lançamento.';
  }

  return null;
}

export function summarizeMonth(transactions, month = getCurrentMonth()) {
  const monthTransactions = transactions.filter((item) => item.date.startsWith(month));
  const incomeTotal = monthTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);
  const expenseTransactions = monthTransactions.filter((item) => item.type === 'expense');
  const expenseTotal = expenseTransactions.reduce((sum, item) => sum + item.amount, 0);
  const totalsByCategory = new Map();

  expenseTransactions.forEach((item) => {
    const category = totalsByCategory.get(item.category_id) || {
      id: item.category_id,
      name: item.category_name,
      color: item.color,
      total: 0,
    };
    category.total += item.amount;
    totalsByCategory.set(item.category_id, category);
  });

  return {
    monthTransactions,
    incomeTotal,
    expenseTotal,
    spentByCategory: [...totalsByCategory.values()].sort((a, b) => b.total - a.total),
  };
}
