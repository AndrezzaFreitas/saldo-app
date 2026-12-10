import { Text, View } from 'react-native';
import styles from '../theme/styles';

export default function Field({ label, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {children}
    </View>
  );
}
