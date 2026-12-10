import { Pressable, Text, View } from 'react-native';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import styles from '../theme/styles';

function CategoryGroup({ title, description, categories, transactions, onDelete }) {
  return (
    <View style={[styles.panel, styles.categoryPanel]}>
      <SectionTitle title={title} />
      <Text style={styles.categoryGroupDescription}>{description}</Text>
      <View style={styles.categoryGrid}>
        {categories.map((category) => {
          const linked = transactions.some((transaction) => transaction.category_id === category.id);
          return (
            <View key={category.id} style={styles.categoryCard}>
              <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
                <View style={[styles.categoryDot, styles.categoryDotLarge, { backgroundColor: category.color }]} />
              </View>
              <View style={styles.categoryCardCopy}>
                <Text style={styles.categoryCardName}>{category.name}</Text>
                <Text style={styles.categoryCardType}>{linked ? 'Em uso' : title.slice(0, -1)}</Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Excluir categoria ${category.name}`}
                disabled={linked}
                onPress={() => onDelete(category)}
                style={[styles.categoryDelete, linked && styles.categoryDeleteDisabled]}
              >
                <Text style={styles.categoryDeleteText}>×</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function CategoriesScreen({
  compact,
  categories,
  transactions,
  onCreateCategory,
  onDeleteCategory,
}) {
  const expenseCategories = categories.filter((category) => category.type === 'expense');
  const incomeCategories = categories.filter((category) => category.type === 'income');

  return (
    <>
      <View style={[styles.pageIntro, compact && styles.pageIntroCompact]}>
        <View>
          <Text style={styles.eyebrow}>ORGANIZE SEU DINHEIRO</Text>
          <Text style={styles.pageTitle}>Categorias</Text>
          <Text style={styles.pageSubtitle}>Personalize a forma de acompanhar cada lançamento.</Text>
        </View>
        <Button onPress={onCreateCategory}>
          <Text style={styles.addButtonText}>＋ <Text style={styles.addButtonLabel}>Nova categoria</Text></Text>
        </Button>
      </View>

      <CategoryGroup
        title="Despesas"
        description="Categorias para organizar seus gastos."
        categories={expenseCategories}
        transactions={transactions}
        onDelete={onDeleteCategory}
      />
      <CategoryGroup
        title="Receitas"
        description="Categorias para identificar suas entradas."
        categories={incomeCategories}
        transactions={transactions}
        onDelete={onDeleteCategory}
      />
      <Text style={styles.footerText}>Feito para cuidar bem do seu dinheiro. <Text style={styles.footerBrand}>saldo.</Text></Text>
    </>
  );
}
