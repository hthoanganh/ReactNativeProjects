import { useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import PaginationDots from './PaginationDots';
import { colors, radius, space } from '../theme';
import type { Expense } from '../types';

interface FeaturedCarouselProps {
  items: Expense[];
}

// Horizontal paging list of the biggest expenses
export default function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();
  const itemWidth = width - space.md * 2;
  const [page, setPage] = useState(0);
  const listRef = useRef<FlatList<Expense>>(null);

  if (items.length === 0) return null;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setPage(Math.round(e.nativeEvent.contentOffset.x / itemWidth));
  };

  return (
    <View>
      <FlatList
        ref={listRef}
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        getItemLayout={(_, index) => ({ length: itemWidth, offset: itemWidth * index, index })}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width: itemWidth }]}>
            <View style={styles.circleBig} />
            <View style={styles.circleSmall} />
            <Text style={styles.kicker}>Khoản chi lớn</Text>
            <Text style={styles.name} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.amount}>{item.amount.toLocaleString('vi-VN')} đ</Text>
            <Text style={styles.meta}>{item.category} · {item.date}</Text>
          </View>
        )}
      />
      <PaginationDots
        count={items.length}
        active={Math.min(page, items.length - 1)}
        onSelect={(i) => listRef.current?.scrollToIndex({ index: i, animated: true })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    padding: space.lg,
    borderRadius: radius.card,
    backgroundColor: colors.brand,
    gap: 4,
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    right: -40,
    top: -50,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  circleSmall: {
    position: 'absolute',
    right: 60,
    bottom: -45,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  kicker: { color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  name: { color: '#fff', fontSize: 22, fontWeight: '700' },
  amount: { color: '#fff', fontSize: 30, fontWeight: '800', marginTop: 2 },
  meta: { color: 'rgba(255,255,255,0.85)' },
});