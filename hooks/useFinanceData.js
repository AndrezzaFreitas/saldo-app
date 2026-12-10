import { useCallback, useEffect, useState } from 'react';
import {
  createCategory as createCategoryRecord,
  deleteCategory as deleteCategoryRecord,
  deleteTransaction as deleteTransactionRecord,
  getFinanceSnapshot,
  saveTransaction as saveTransactionRecord,
} from '../infra/financeRepository';
import { CATEGORY_COLORS } from '../theme/colors';
import { parseAmount, parseBrazilianDate, validateTransaction } from '../domain/finance';

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

function categoryDeleteError(error) {
  const message = errorMessage(error);
  if (message.includes('FOREIGN KEY') || message.includes('constraint')) {
    return 'Esta categoria está vinculada a um lançamento e não pode ser excluída.';
  }
  return `Não foi possível excluir a categoria. ${message}`;
}

export default function useFinanceData() {
  const [snapshot, setSnapshot] = useState({ categories: [], transactions: [] });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [notice, setNotice] = useState('');

  const refresh = useCallback(async () => {
    try {
      const nextSnapshot = await getFinanceSnapshot();
      setSnapshot(nextSnapshot);
      setLoadError('');
      return true;
    } catch (error) {
      setLoadError(`Não foi possível carregar seus dados. ${errorMessage(error)}`);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const retryLoad = useCallback(() => {
    setLoading(true);
    return refresh();
  }, [refresh]);

  useEffect(() => {
    let active = true;
    getFinanceSnapshot()
      .then((nextSnapshot) => {
        if (active) {
          setSnapshot(nextSnapshot);
          setLoadError('');
        }
      })
      .catch((error) => {
        if (active) setLoadError(`Não foi possível carregar seus dados. ${errorMessage(error)}`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const runMutation = useCallback(async (operation, successMessage, getError = errorMessage) => {
    try {
      await operation();
      await refresh();
      setNotice(successMessage);
      return { success: true };
    } catch (error) {
      return { success: false, error: getError(error) };
    }
  }, [refresh]);

  const saveTransaction = useCallback(async (transaction, id) => {
    const validationError = validateTransaction(transaction, snapshot.categories);
    if (validationError) return { success: false, error: validationError };

    const normalized = {
      ...transaction,
      description: transaction.description.trim(),
      amount: parseAmount(transaction.amount),
      date: parseBrazilianDate(transaction.date),
    };
    return runMutation(
      () => saveTransactionRecord(normalized, id),
      id ? 'Lançamento atualizado.' : 'Lançamento adicionado.',
      (error) => `Não foi possível salvar o lançamento. ${errorMessage(error)}`
    );
  }, [runMutation, snapshot.categories]);

  const deleteTransaction = useCallback(async (id) => {
    const result = await runMutation(
      () => deleteTransactionRecord(id),
      'Lançamento excluído.',
      (error) => `Não foi possível excluir o lançamento. ${errorMessage(error)}`
    );
    if (!result.success) setNotice(result.error);
    return result;
  }, [runMutation]);

  const createCategory = useCallback(async ({ name, type }) => {
    if (!name.trim()) return { success: false, error: 'Informe o nome da categoria.' };

    const category = {
      name: name.trim(),
      type,
      color: CATEGORY_COLORS[snapshot.categories.length % CATEGORY_COLORS.length],
    };
    return runMutation(
      () => createCategoryRecord(category),
      'Categoria criada.',
      (error) => errorMessage(error).includes('UNIQUE')
        ? 'Já existe uma categoria com esse nome e tipo.'
        : `Não foi possível criar a categoria. ${errorMessage(error)}`
    );
  }, [runMutation, snapshot.categories.length]);

  const deleteCategory = useCallback(async (id) => {
    const result = await runMutation(
      () => deleteCategoryRecord(id),
      'Categoria excluída.',
      categoryDeleteError
    );
    if (!result.success) setNotice(result.error);
    return result;
  }, [runMutation]);

  return {
    categories: snapshot.categories,
    transactions: snapshot.transactions,
    loading,
    loadError,
    notice,
    retryLoad,
    saveTransaction,
    deleteTransaction,
    createCategory,
    deleteCategory,
  };
}
