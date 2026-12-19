import { createElement, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Chip from './Chip';
import { space } from '../theme';

interface DateTimeFieldProps {
  value: Date;
  onChange: (date: Date) => void;
  dateOnly?: boolean; // chỉ chọn ngày, không chọn giờ
}

const pad = (n: number) => String(n).padStart(2, '0');
const toDateStr = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toTimeStr = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

// Thư viện chọn ngày giờ gốc không chạy trên web nên chỉ nạp khi không phải web
const NativePicker: any =
  Platform.OS === 'web' ? null : require('@react-native-community/datetimepicker').default;

const webInput = {
  padding: 10,
  borderRadius: 8,
  border: '1px solid #e5e5ea',
  background: '#f5f5f7',
  fontSize: 16,
  fontFamily: 'inherit',
};

export default function DateTimeField({ value, onChange, dateOnly = false }: DateTimeFieldProps) {
  const [mode, setMode] = useState<'date' | 'time' | null>(null);

  // Web: dùng ô ngày và ô giờ của trình duyệt
  if (Platform.OS === 'web') {
    return (
      <View style={styles.row}>
        {createElement('input', {
          type: 'date',
          value: toDateStr(value),
          onChange: (e: any) => {
            const [y, m, d] = String(e.target.value).split('-').map(Number);
            if (!y) return;
            const next = new Date(value);
            next.setFullYear(y, m - 1, d);
            onChange(next);
          },
          style: webInput,
        })}
        {!dateOnly &&
          createElement('input', {
            type: 'time',
            value: toTimeStr(value),
            onChange: (e: any) => {
              const [h, mi] = String(e.target.value).split(':').map(Number);
              if (Number.isNaN(h) || Number.isNaN(mi)) return;
              const next = new Date(value);
              next.setHours(h, mi, 0, 0);
              onChange(next);
            },
            style: webInput,
          })}
      </View>
    );
  }

  // Android / iOS: hộp chọn của hệ điều hành
  return (
    <View style={{ gap: space.sm }}>
      <View style={styles.row}>
        <Chip label={value.toLocaleDateString('vi-VN')} onPress={() => setMode('date')} />
        {!dateOnly && (
          <Chip
            label={value.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
            onPress={() => setMode('time')}
          />
        )}
      </View>
      {mode && (
        <NativePicker
          value={value}
          mode={mode}
          onChange={(event: any, picked?: Date) => {
            // Android tự đóng hộp chọn; iOS giữ mở đến khi bấm "Xong"
            if (Platform.OS === 'android') setMode(null);
            if (event?.type !== 'dismissed' && picked) onChange(picked);
          }}
        />
      )}
      {mode && Platform.OS === 'ios' && <Chip label="Xong" active onPress={() => setMode(null)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});