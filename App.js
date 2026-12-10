import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AppHeader from './components/AppHeader';
import CategoryFormModal from './components/CategoryFormModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import TransactionFormModal from './components/TransactionFormModal';
import CategoriesScreen from './screens/CategoriesScreen';
import DashboardScreen from './screens/DashboardScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import { summarizeMonth } from './domain/finance';
import useFinanceData from './hooks/useFinanceData';
import { COLORS } from './theme/colors';
import styles from './theme/styles';

export default function App() {
  return (
    <SafeAreaProvider>
      <FinanceApp />
    </SafeAreaProvider>
  );
}

function FinanceApp() {
  const { width } = useWindowDimensions();
  const compact = width < 700;
  const [screen, setScreen] = useState('home');
  const [filter, setFilter] = useState('all');
  const [transactionModal, setTransactionModal] = useState(false);
  const [categoryModal, setCategoryModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const {
    categories,
    transactions,
    loading,
    loadError,
    notice,
    retryLoad,
    saveTransaction,
    deleteTransaction,
    createCategory,
    deleteCategory,
  } = useFinanceData();

  const openNewTransaction = () => {
    setEditingTransaction(null);
    setTransactionModal(true);
  };

  const openEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setTransactionModal(true);
  };

  const closeTransactionModal = () => {
    setTransactionModal(false);
    setEditingTransaction(null);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'transaction') {
      await deleteTransaction(pendingDelete.item.id);
    } else {
      await deleteCategory(pendingDelete.item.id);
    }
    setPendingDelete(null);
  };

  const summary = summarizeMonth(transactions);

  if (loading) {
    return (
      <SafeAreaView style={styles.app}>
        <View style={styles.loadingScreen}>
          <ActivityIndicator size="large" color={COLORS.green} />
          <Text style={styles.loadingText}>Preparando seu espaço financeiro...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="dark" />
      <AppHeader
        screen={screen}
        onNavigate={setScreen}
        onAddTransaction={openNewTransaction}
      />
      <ScrollView contentContainerStyle={styles.pageScroll}>
        <View style={[styles.page, compact && styles.pageCompact]}>
          {loadError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorText}>{loadError}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={retryLoad}
              >
                <Text style={styles.textAction}>Tentar novamente</Text>
              </Pressable>
            </View>
          ) : null}
          {notice ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{notice}</Text> : null}

          {screen === 'home' ? (
            <DashboardScreen
              compact={compact}
              transactions={transactions}
              summary={summary}
              onAddTransaction={openNewTransaction}
              onNavigate={setScreen}
            />
          ) : null}
          {screen === 'transactions' ? (
            <TransactionsScreen
              compact={compact}
              transactions={transactions}
              filter={filter}
              onFilterChange={setFilter}
              onAddTransaction={openNewTransaction}
              onEditTransaction={openEditTransaction}
              onDeleteTransaction={(transaction) => setPendingDelete({ kind: 'transaction', item: transaction })}
            />
          ) : null}
          {screen === 'categories' ? (
            <CategoriesScreen
              compact={compact}
              categories={categories}
              transactions={transactions}
              onCreateCategory={() => setCategoryModal(true)}
              onDeleteCategory={(category) => setPendingDelete({ kind: 'category', item: category })}
            />
          ) : null}
        </View>
      </ScrollView>

      {transactionModal ? (
        <TransactionFormModal
          key={editingTransaction?.id ?? 'new'}
          visible
          transaction={editingTransaction}
          categories={categories}
          onClose={closeTransactionModal}
          onSave={saveTransaction}
        />
      ) : null}
      {categoryModal ? (
        <CategoryFormModal
          visible
          onClose={() => setCategoryModal(false)}
          onSave={createCategory}
        />
      ) : null}
      {pendingDelete ? (
        <ConfirmDeleteModal
          target={pendingDelete}
          onClose={() => setPendingDelete(null)}
          onConfirm={confirmDelete}
        />
      ) : null}
    </SafeAreaView>
  );
}
