import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import Button from './Button';
import styles from '../theme/styles';

const NAV_ITEMS = [
  { key: 'home', title: 'Visão geral', mark: '⌂' },
  { key: 'transactions', title: 'Lançamentos', mark: '↕' },
  { key: 'categories', title: 'Categorias', mark: '▦' },
];

function Navigation({ screen, onNavigate, compact = false }) {
  return (
    <View style={compact ? styles.navigationCompact : styles.navigation}>
      {NAV_ITEMS.map((item) => (
        <Pressable
          key={item.key}
          accessibilityRole="button"
          accessibilityState={{ selected: screen === item.key }}
          onPress={() => onNavigate(item.key)}
          style={[styles.navItem, screen === item.key && styles.navItemActive]}
        >
          <Text style={styles.navMark}>{item.mark}</Text>
          <Text style={[styles.navText, screen === item.key && styles.navTextActive]}>{item.title}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function AppHeader({ screen, onNavigate, onAddTransaction }) {
  const { width } = useWindowDimensions();
  const compact = width < 700;

  return (
    <View style={styles.topbar}>
      <View style={[styles.topbarInner, compact && styles.topbarInnerCompact]}>
        <Pressable accessibilityRole="button" onPress={() => onNavigate('home')} style={styles.brand}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>s</Text></View>
          <Text style={styles.brandName}>saldo<Text style={styles.brandPeriod}>.</Text></Text>
        </Pressable>
        {!compact ? <Navigation screen={screen} onNavigate={onNavigate} /> : null}
        <Button onPress={onAddTransaction} style={styles.addButton}>
          <Text style={styles.addButtonText}>＋ <Text style={styles.addButtonLabel}>Novo lançamento</Text></Text>
        </Button>
        {compact ? <Navigation screen={screen} onNavigate={onNavigate} compact /> : null}
      </View>
    </View>
  );
}
