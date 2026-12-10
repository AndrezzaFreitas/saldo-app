import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { formatDate, formatDateInput, getToday } from '../domain/finance';
import styles from '../theme/styles';
import ChoiceChip from './ChoiceChip';
import Field from './Field';
import ModalActions from './ModalActions';
import ModalShell from './ModalShell';

function getInitialValues(transaction, categories) {
  const type = transaction?.type || 'expense';
  return {
    description: transaction?.description || '',
    amount: transaction ? String(transaction.amount).replace('.', ',') : '',
    date: formatDate(transaction?.date || getToday()),
    type,
    category_id: transaction?.category_id ?? categories.find((item) => item.type === type)?.id ?? null,
  };
}

export default function TransactionFormModal({
  visible,
  transaction,
  categories,
  onClose,
  onSave,
}) {
  const [values, setValues] = useState(() => getInitialValues(transaction, categories));
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const availableCategories = categories.filter((item) => item.type === values.type);

  const updateValue = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const save = async () => {
    setSaving(true);
    setFormError('');
    const result = await onSave(values, transaction?.id);
    setSaving(false);
    if (result.success) {
      onClose();
    } else {
      setFormError(result.error);
    }
  };

  return (
    <ModalShell visible={visible} onClose={onClose}>
      <View style={styles.modalHeader}>
        <View>
          <Text style={styles.modalEyebrow}>{transaction ? 'ATUALIZE SEU REGISTRO' : 'NOVO REGISTRO'}</Text>
          <Text style={styles.modalTitle}>{transaction ? 'Editar lançamento' : 'Novo lançamento'}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.modalClose}>
          <Text style={styles.modalCloseText}>×</Text>
        </Pressable>
      </View>
      <Field label="Tipo">
        <View style={styles.formTypeRow}>
          {[
            ['expense', 'Despesa'],
            ['income', 'Receita'],
          ].map(([type, label]) => (
            <Pressable
              key={type}
              accessibilityRole="button"
              accessibilityState={{ selected: values.type === type }}
              onPress={() => {
                const category = categories.find((item) => item.type === type);
                setValues((current) => ({ ...current, type, category_id: category?.id ?? null }));
              }}
              style={[styles.formTypeButton, values.type === type && styles.formTypeSelected]}
            >
              <Text style={[styles.formTypeText, values.type === type && styles.formTypeTextSelected]}>
                {type === 'expense' ? '↗  ' : '↙  '}{label}
              </Text>
            </Pressable>
          ))}
        </View>
      </Field>
      <Field label="Descrição">
        <TextInput
          value={values.description}
          onChangeText={(value) => updateValue('description', value)}
          placeholder="Ex.: Mercado da semana"
          placeholderTextColor="#A0AAA3"
          style={styles.textInput}
          maxLength={100}
        />
      </Field>
      <View style={styles.formColumns}>
        <View style={styles.formColumn}>
          <Field label="Valor">
            <View style={styles.amountInputWrap}>
              <Text style={styles.currencyPrefix}>R$</Text>
              <TextInput
                value={values.amount}
                onChangeText={(value) => updateValue('amount', value)}
                placeholder="0,00"
                placeholderTextColor="#A0AAA3"
                keyboardType="decimal-pad"
                style={styles.amountInput}
              />
            </View>
          </Field>
        </View>
        <View style={styles.formColumn}>
          <Field label="Data">
            <TextInput
              value={values.date}
              onChangeText={(value) => updateValue('date', formatDateInput(value))}
              placeholder="dd/MM/yyyy"
              placeholderTextColor="#A0AAA3"
              style={styles.textInput}
              maxLength={10}
            />
          </Field>
        </View>
      </View>
      <Field label="Categoria">
        <View style={styles.formCategoryChoices}>
          {availableCategories.map((category) => (
            <ChoiceChip
              key={category.id}
              label={category.name}
              color={category.color}
              selected={values.category_id === category.id}
              onPress={() => updateValue('category_id', category.id)}
            />
          ))}
          {!availableCategories.length ? (
            <Text style={styles.noCategoriesText}>Nenhuma categoria para este tipo. Crie uma na tela Categorias.</Text>
          ) : null}
        </View>
      </Field>
      {formError ? <Text style={styles.formError}>{formError}</Text> : null}
      <ModalActions
        onCancel={onClose}
        onConfirm={save}
        confirmLabel={transaction ? 'Salvar alterações' : 'Salvar lançamento'}
        confirmDisabled={!availableCategories.length || saving}
      />
    </ModalShell>
  );
}
