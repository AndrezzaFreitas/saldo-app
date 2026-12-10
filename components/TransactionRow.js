import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { formatCurrency, formatDate } from '../domain/finance';
import { COLORS } from '../theme/colors';
import styles from '../theme/styles';

export default function TransactionRow({ transaction, onEdit, onDelete, compact = false }) {
  const { width } = useWindowDimensions();
  const smallScreen = width < 520;
  const income = transaction.type === 'income';
  const color = transaction.color || COLORS.green;

  return (
    <View style={[styles.transactionRow, compact && styles.transactionRowCompact]}>
      <View style={[styles.categoryMark, { backgroundColor: `${color}22` }]}>
        <View style={[styles.categoryDot, { backgroundColor: color }]} />
      </View>
      <View style={styles.transactionInfo}>
        <Text numberOfLines={1} style={styles.transactionDescription}>{transaction.description}</Text>
        <Text numberOfLines={1} style={styles.transactionMeta}>
          {transaction.category_name} <Text style={styles.metaDot}>·</Text> {formatDate(transaction.date)}
        </Text>
      </View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[styles.transactionAmount, { color: income ? COLORS.green : COLORS.ink }]}
      >
        {income ? '+' : '−'} {formatCurrency(transaction.amount)}
      </Text>
      {!compact ? (
        <View style={styles.rowActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Editar lançamento" onPress={onEdit} hitSlop={8}>
            <Text style={styles.rowActionText}>{smallScreen ? '✎' : 'Editar'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Excluir lançamento" onPress={onDelete} hitSlop={8}>
            <Text style={[styles.rowActionText, styles.deleteText]}>{smallScreen ? '×' : 'Excluir'}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
