import { Pressable, Text, View } from 'react-native';
import styles from '../theme/styles';

export default function ChoiceChip({ label, selected, onPress, color }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.choiceChip, selected && styles.choiceChipSelected]}
    >
      {color ? <View style={[styles.choiceDot, { backgroundColor: color }]} /> : null}
      <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{label}</Text>
    </Pressable>
  );
}
