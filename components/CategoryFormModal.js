import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import styles from '../theme/styles';
import Field from './Field';
import ModalActions from './ModalActions';
import ModalShell from './ModalShell';

export default function CategoryFormModal({ visible, onClose, onSave }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('expense');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    setFormError('');
    const result = await onSave({ name, type });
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
        <View><Text style={styles.modalEyebrow}>ORGANIZE DO SEU JEITO</Text><Text style={styles.modalTitle}>Nova categoria</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.modalClose}>
          <Text style={styles.modalCloseText}>×</Text>
        </Pressable>
      </View>
      <Field label="Nome da categoria">
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ex.: Educação"
          placeholderTextColor="#A0AAA3"
          style={styles.textInput}
          maxLength={40}
          autoFocus
        />
      </Field>
      <Field label="Tipo">
        <View style={styles.formTypeRow}>
          {[
            ['expense', 'Despesa'],
            ['income', 'Receita'],
          ].map(([value, label]) => (
            <Pressable
              key={value}
              accessibilityRole="button"
              accessibilityState={{ selected: type === value }}
              onPress={() => setType(value)}
              style={[styles.formTypeButton, type === value && styles.formTypeSelected]}
            >
              <Text style={[styles.formTypeText, type === value && styles.formTypeTextSelected]}>{label}</Text>
            </Pressable>
          ))}
        </View>
      </Field>
      {formError ? <Text style={styles.formError}>{formError}</Text> : null}
      <ModalActions
        onCancel={onClose}
        onConfirm={save}
        confirmLabel="Criar categoria"
        confirmDisabled={saving}
      />
    </ModalShell>
  );
}
