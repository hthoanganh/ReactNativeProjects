import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

interface PaginationDotsProps {
  count: number;
  active: number;
  onSelect?: (index: number) => void;
}

// Shows which page of a carousel is on screen; tap a dot to jump to that page
export default function PaginationDots({ count, active, onSelect }: PaginationDotsProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, i) => (
        <Pressable key={i} hitSlop={8} onPress={() => onSelect?.(i)}>
          <View style={[styles.dot, i === active && styles.dotActive]} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#c7c7cc' },
  dotActive: { width: 22, backgroundColor: colors.brand },
});