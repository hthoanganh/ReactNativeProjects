import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import MapView, { Callout, Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useExpenses } from '../data/expensesStore';
import useUserLocation from '../hooks/useUserLocation';
import { distanceKm } from '../utils/distance';
import { colors, radius, shadow, space } from '../theme';

const PADDING = { top: 120, right: 60, bottom: 220, left: 60 };
// Tâm khu vực các khoản chi (Cao Lãnh)
const AREA = { lat: 10.4602, lng: 105.6331 };

export default function MapScreen() {
  const EXPENSES = useExpenses();
  const { coords, status } = useUserLocation();
  const insets = useSafeAreaInsets();
  const mapRef = useRef<MapView>(null);

  // Viên thuốc tab cao 78 + khoảng cách đáy; nút nằm phía trên nó
  const buttonsBottom = Math.max(insets.bottom, 14) + 4 + 78 + 12;

  // Thu phóng bản đồ cho thấy hết các ghim
  const showAll = () => {
    if (EXPENSES.length === 0) return;
    const points = EXPENSES.map((e) => ({ latitude: e.lat, longitude: e.lng }));
    mapRef.current?.fitToCoordinates(points, { edgePadding: PADDING, animated: true });
  };

  const showMe = () => {
    if (coords) {
      mapRef.current?.animateToRegion({ ...coords, latitudeDelta: 0.04, longitudeDelta: 0.04 }, 600);
    }
  };

  // Vị trí của bạn cách khu vực các khoản chi bao xa (giả lập thường rất xa)
  const awayKm = coords ? distanceKm(coords, AREA) : 0;
  const bannerTop = insets.top + space.sm;

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={{
          latitude: AREA.lat,
          longitude: AREA.lng,
          latitudeDelta: 0.06,
          longitudeDelta: 0.06,
        }}
        onMapReady={showAll}
        showsUserLocation
      >
        {EXPENSES.map((expense) => (
          <Marker key={expense.id} coordinate={{ latitude: expense.lat, longitude: expense.lng }}>
            <Callout
              onPress={() =>
                router.push({ pathname: '/expense/[id]', params: { id: expense.id } })
              }
            >
              <View style={{ maxWidth: 200 }}>
                <Text style={{ fontWeight: '700' }}>{expense.title}</Text>
                <Text>{expense.place}</Text>
                <Text>{expense.amount.toLocaleString('vi-VN')} đ · bấm để xem</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {status === 'denied' && (
        <View style={[styles.banner, { top: bannerTop }]}>
          <Text style={styles.bannerText}>
            Chưa lấy được vị trí của bạn. Bản đồ đang hiển thị khu vực các khoản chi.
          </Text>
        </View>
      )}
      {status === 'granted' && awayKm > 100 && (
        <View style={[styles.banner, { top: bannerTop }]}>
          <Text style={styles.bannerText}>
            Vị trí của bạn cách các khoản chi khoảng {Math.round(awayKm)} km (có thể do giả lập GPS).
          </Text>
        </View>
      )}

      <View style={[styles.buttons, { bottom: buttonsBottom }]}>
        <Pressable style={styles.btn} onPress={showAll}>
          <Text style={styles.btnText}>Tất cả</Text>
        </Pressable>
        {coords && (
          <Pressable style={styles.btn} onPress={showMe}>
            <Text style={styles.btnText}>Vị trí tôi</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  banner: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: 'rgba(255,255,255,0.92)',
    ...shadow,
  },
  bannerText: { color: colors.ink },
  buttons: { position: 'absolute', right: space.md, gap: space.sm },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.box,
    backgroundColor: colors.brand,
    alignItems: 'center',
    ...shadow,
  },
  btnText: { color: '#fff', fontWeight: '600' },
});