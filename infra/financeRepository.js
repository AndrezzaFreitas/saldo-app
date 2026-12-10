import { getDatabase } from './database';

export async function getFinanceSnapshot() {
  const db = await getDatabase();
  const [categories, transactions] = await Promise.all([
    db.getAllAsync('SELECT * FROM categories ORDER BY name COLLATE NOCASE'),
    db.getAllAsync(`
      SELECT t.*, c.name AS category_name, c.color
      FROM transactions t
      JOIN categories c ON c.id = t.category_id
      ORDER BY t.date DESC, t.id DESC
    `),
  ]);

  return { categories, transactions };
}

export async function saveTransaction(transaction, id) {
  const db = await getDatabase();
  if (id) {
    await db.runAsync(
      'UPDATE transactions SET description = ?, type = ?, category_id = ?, amount = ?, date = ? WHERE id = ?',
      transaction.description,
      transaction.type,
      transaction.category_id,
      transaction.amount,
      transaction.date,
      id
    );
    return;
  }

  await db.runAsync(
    'INSERT INTO transactions (description, type, category_id, amount, date) VALUES (?, ?, ?, ?, ?)',
    transaction.description,
    transaction.type,
    transaction.category_id,
    transaction.amount,
    transaction.date
  );
}

export async function deleteTransaction(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM transactions WHERE id = ?', id);
}

export async function createCategory(category) {
  const db = await getDatabase();
  await db.runAsync(
    'INSERT INTO categories (name, type, color) VALUES (?, ?, ?)',
    category.name,
    category.type,
    category.color
  );
}

export async function deleteCategory(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM categories WHERE id = ?', id);
}
