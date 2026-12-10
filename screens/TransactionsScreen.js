import { Text, View } from 'react-native';
import Button from '../components/Button';
import ChoiceChip from '../components/ChoiceChip';
import TransactionRow from '../components/TransactionRow';
import styles from '../theme/styles';

const FILTERS = [
  ['all', 'Todos'],
  ['income', 'Receitas'],
  ['expense', 'Despesas'],
];

export default function TransactionsScreen({
  compact,
  transactions,
  filter,
  onFilterChange,
  onAddTransaction,
  onEditTransaction,
  onDeleteTransaction,
}) {
  const visibleTransactions = transactions.filter((item) => filter === 'all' || item.type === filter);

  return (
    <>
      <View style={[styles.pageIntro, compact && styles.pageIntroCompact]}>
        <View>
          <Text style={styles.eyebrow}>ACOMPANHE CADA MOVIMENTO</Text>
          <Text style={styles.pageTitle}>Lançamentos</Text>
          <Text style={styles.pageSubtitle}>Seu extrato completo, organizado por data.</Text>
        </View>
        <Button onPress={onAddTransaction}>
          <Text style={styles.addButtonText}>＋ <Text style={styles.addButtonLabel}>Novo lançamento</Text></Text>
        </Button>
      </View>

      <View style={styles.panel}>
        <View style={[styles.filterBar, compact && styles.filterBarCompact]}>
          <Text style={styles.filterHeading}>{visibleTransactions.length} {visibleTransactions.length === 1 ? 'lançamento' : 'lançamentos'}</Text>
          <View style={styles.filterChips}>
            {FILTERS.map(([key, title]) => (
              <ChoiceChip key={key} label={title} selected={filter === key} onPress={() => onFilterChange(key)} />
            ))}
          </View>
        </View>
        {visibleTransactions.length ? (
          <View>
            {visibleTransactions.map((item) => (
              <TransactionRow
                key={item.id}
                transaction={item}
                onEdit={() => onEditTransaction(item)}
                onDelete={() => onDeleteTransaction(item)}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyMark}>◌</Text>
            <Text style={styles.emptyTitle}>{transactions.length ? 'Nenhum resultado neste filtro' : 'Ainda não há lançamentos'}</Text>
            <Text style={styles.emptyDescription}>{transactions.length ? 'Experimente escolher outro tipo.' : 'Adicione uma receita ou despesa para começar seu extrato.'}</Text>
            {!transactions.length ? (
              <Button onPress={onAddTransaction} style={styles.emptyButton}>
                <Text style={styles.addButtonText}>＋ <Text style={styles.addButtonLabel}>Criar lançamento</Text></Text>
              </Button>
            ) : null}
          </View>
        )}
      </View>
      <Text style={styles.footerText}>Feito para cuidar bem do seu dinheiro. <Text style={styles.footerBrand}>saldo.</Text></Text>
    </>
  );
}
