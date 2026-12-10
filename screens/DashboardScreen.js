import { Text, View } from 'react-native';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import TransactionRow from '../components/TransactionRow';
import { formatCurrency, formatMonth, getCurrentMonth } from '../domain/finance';
import { COLORS } from '../theme/colors';
import styles from '../theme/styles';

function MonthlyBalanceCard({ incomeTotal, expenseTotal }) {
  return (
    <View style={styles.balanceCard}>
      <View style={styles.balanceTop}>
        <View>
          <Text style={styles.balanceLabel}>SALDO DO MÊS</Text>
          <Text style={styles.balanceValue}>{formatCurrency(incomeTotal - expenseTotal)}</Text>
          <Text style={styles.balanceCaption}>Receitas menos despesas em {formatMonth(getCurrentMonth())}</Text>
        </View>
        <View style={styles.balanceIcon}><Text style={styles.balanceIconText}>↗</Text></View>
      </View>
      <View style={styles.balanceDivider} />
      <View style={styles.balanceBreakdown}>
        <View style={styles.balanceMetric}>
          <View style={styles.metricIconIncome}><Text style={styles.metricIconText}>↙</Text></View>
          <View><Text style={styles.balanceMetricLabel}>Receitas</Text><Text style={styles.balanceMetricValue}>{formatCurrency(incomeTotal)}</Text></View>
        </View>
        <View style={styles.breakdownDivider} />
        <View style={styles.balanceMetric}>
          <View style={styles.metricIconExpense}><Text style={styles.metricIconText}>↗</Text></View>
          <View><Text style={styles.balanceMetricLabel}>Despesas</Text><Text style={styles.balanceMetricValue}>{formatCurrency(expenseTotal)}</Text></View>
        </View>
      </View>
      <View style={styles.balanceDecorationOne} />
      <View style={styles.balanceDecorationTwo} />
    </View>
  );
}

function MonthlyStats({ summary }) {
  const { monthTransactions, incomeTotal, expenseTotal } = summary;
  const incomesCount = monthTransactions.filter((item) => item.type === 'income').length;
  const expensesCount = monthTransactions.filter((item) => item.type === 'expense').length;

  return (
    <View style={styles.statGrid}>
      <View style={styles.statCard}>
        <View style={styles.statHeader}><Text style={styles.statLabel}>TOTAL DE RECEITAS</Text><View style={styles.statDotIncome} /></View>
        <Text style={[styles.statValue, { color: COLORS.green }]}>{formatCurrency(incomeTotal)}</Text>
        <Text style={styles.statFoot}>{incomesCount} lançamentos neste mês</Text>
      </View>
      <View style={styles.statCard}>
        <View style={styles.statHeader}><Text style={styles.statLabel}>TOTAL DE DESPESAS</Text><View style={styles.statDotExpense} /></View>
        <Text style={styles.statValue}>{formatCurrency(expenseTotal)}</Text>
        <Text style={styles.statFoot}>{expensesCount} lançamentos neste mês</Text>
      </View>
      <View style={styles.statCard}>
        <View style={styles.statHeader}><Text style={styles.statLabel}>LANÇAMENTOS</Text><Text style={styles.statMiniMark}>#</Text></View>
        <Text style={styles.statValue}>{monthTransactions.length}</Text>
        <Text style={styles.statFoot}>registrados neste mês</Text>
      </View>
    </View>
  );
}

function CategorySpending({ spentByCategory, expenseTotal, onShowCategories }) {
  return (
    <View style={[styles.panel, styles.dashboardPanel]}>
      <SectionTitle title="Despesas por categoria" action="Ver todas" onAction={onShowCategories} />
      {spentByCategory.length ? (
        <View style={styles.categorySpendList}>
          {spentByCategory.slice(0, 5).map((item) => {
            const percent = expenseTotal ? Math.min((item.total / expenseTotal) * 100, 100) : 0;
            return (
              <View key={item.id} style={styles.spendItem}>
                <View style={styles.spendItemTop}>
                  <View style={styles.spendNameRow}><View style={[styles.categoryDot, { backgroundColor: item.color }]} /><Text style={styles.spendName}>{item.name}</Text></View>
                  <Text style={styles.spendAmount}>{formatCurrency(item.total)}</Text>
                </View>
                <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${percent}%`, backgroundColor: item.color }]} /></View>
              </View>
            );
          })}
        </View>
      ) : (
        <View style={styles.emptyStateSmall}>
          <Text style={styles.emptyMark}>◌</Text>
          <Text style={styles.emptyTitle}>Sem despesas por aqui</Text>
          <Text style={styles.emptyDescription}>Seus gastos por categoria vão aparecer quando você registrar uma despesa.</Text>
        </View>
      )}
    </View>
  );
}

function RecentTransactions({ transactions, onAddTransaction, onShowTransactions }) {
  return (
    <View style={[styles.panel, styles.dashboardPanel, styles.recentPanel]}>
      <SectionTitle title="Últimos lançamentos" action="Ver extrato" onAction={onShowTransactions} />
      {transactions.length ? (
        <View style={styles.recentList}>
          {transactions.slice(0, 5).map((item) => <TransactionRow key={item.id} transaction={item} compact />)}
        </View>
      ) : (
        <View style={styles.emptyStateSmall}>
          <Text style={styles.emptyMark}>＋</Text>
          <Text style={styles.emptyTitle}>Seu extrato começa aqui</Text>
          <Text style={styles.emptyDescription}>Adicione seu primeiro lançamento para acompanhar receitas e despesas.</Text>
          <Button onPress={onAddTransaction} variant="secondary" style={styles.emptyButton}><Text style={styles.secondaryButtonText}>Adicionar lançamento</Text></Button>
        </View>
      )}
    </View>
  );
}

export default function DashboardScreen({
  compact,
  transactions,
  summary,
  onAddTransaction,
  onNavigate,
}) {
  const { incomeTotal, expenseTotal, spentByCategory } = summary;

  return (
    <>
      <View style={[styles.pageIntro, compact && styles.pageIntroCompact]}>
        <View>
          <Text style={styles.eyebrow}>SEU RESUMO FINANCEIRO</Text>
          <Text style={styles.pageTitle}>Visão geral</Text>
          <Text style={styles.pageSubtitle}>Um olhar tranquilo sobre o seu dinheiro.</Text>
        </View>
        <View style={styles.monthBadge}><Text style={styles.monthBadgeDot}>●</Text><Text style={styles.monthBadgeText}>{formatMonth(getCurrentMonth())}</Text></View>
      </View>

      {expenseTotal > incomeTotal ? (
        <View style={styles.alertBanner}>
          <View style={styles.alertIcon}><Text style={styles.alertIconText}>!</Text></View>
          <View style={styles.alertCopy}>
            <Text style={styles.alertTitle}>Atenção ao seu saldo</Text>
            <Text style={styles.alertDescription}>As despesas deste mês superaram as receitas em {formatCurrency(expenseTotal - incomeTotal)}.</Text>
          </View>
        </View>
      ) : null}

      <MonthlyBalanceCard incomeTotal={incomeTotal} expenseTotal={expenseTotal} />
      <MonthlyStats summary={summary} />

      <View style={[styles.dashboardGrid, compact && styles.dashboardGridCompact]}>
        <CategorySpending
          spentByCategory={spentByCategory}
          expenseTotal={expenseTotal}
          onShowCategories={() => onNavigate('categories')}
        />
        <RecentTransactions
          transactions={transactions}
          onAddTransaction={onAddTransaction}
          onShowTransactions={() => onNavigate('transactions')}
        />
      </View>

      {expenseTotal > incomeTotal ? (
        <View style={styles.adviceCard}>
          <Text style={styles.adviceMark}>✳</Text>
          <View><Text style={styles.adviceTitle}>Pequenos passos fazem diferença</Text><Text style={styles.adviceText}>Veja os gastos por categoria e encontre onde ajustar no próximo mês.</Text></View>
        </View>
      ) : null}
      <Text style={styles.footerText}>Feito para cuidar bem do seu dinheiro. <Text style={styles.footerBrand}>saldo.</Text></Text>
    </>
  );
}
