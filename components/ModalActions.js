import { Text, View, useWindowDimensions } from 'react-native';
import Button from './Button';
import styles from '../theme/styles';

export default function ModalActions({
  onCancel,
  onConfirm,
  confirmLabel,
  confirmDisabled = false,
  destructive = false,
}) {
  const { width } = useWindowDimensions();
  const stacked = width < 400;

  return (
    <View style={[styles.modalActions, stacked && styles.modalActionsStacked]}>
      <Button
        variant="secondary"
        onPress={onCancel}
        style={[styles.modalActionButton, stacked && styles.modalActionButtonStacked]}
      >
        <Text style={styles.secondaryButtonText}>Cancelar</Text>
      </Button>
      <Button
        onPress={onConfirm}
        disabled={confirmDisabled}
        style={[
          styles.modalActionButton,
          stacked && styles.modalActionButtonStacked,
          destructive && styles.deleteButton,
        ]}
      >
        <Text style={styles.addButtonLabel}>{confirmLabel}</Text>
      </Button>
    </View>
  );
}
