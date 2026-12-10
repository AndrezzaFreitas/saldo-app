import { Pressable, Text, View } from 'react-native';
import styles from '../theme/styles';
import ModalActions from './ModalActions';
import ModalShell from './ModalShell';

export default function ConfirmDeleteModal({ target, onClose, onConfirm }) {
  const isTransaction = target?.kind === 'transaction';
  const name = isTransaction ? target?.item.description : target?.item.name;

  return (
    <ModalShell visible={Boolean(target)} onClose={onClose}>
      {target ? (
        <>
          <View style={styles.modalHeader}>
            <View><Text style={styles.modalEyebrow}>CONFIRMAR EXCLUSÃO</Text><Text style={styles.modalTitle}>Tem certeza?</Text></View>
            <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} style={styles.modalClose}>
              <Text style={styles.modalCloseText}>×</Text>
            </Pressable>
          </View>
          <Text style={styles.confirmDescription}>
            {isTransaction
              ? `O lançamento “${name}” será removido permanentemente.`
              : `A categoria “${name}” será removida permanentemente.`}
          </Text>
          <ModalActions
            onCancel={onClose}
            onConfirm={onConfirm}
            confirmLabel="Excluir"
            destructive
          />
        </>
      ) : null}
    </ModalShell>
  );
}
