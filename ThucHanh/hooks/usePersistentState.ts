import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Giống useState, nhưng tự đọc từ bộ nhớ máy lúc mở app và tự lưu mỗi khi giá trị đổi.
// `loaded` là false cho tới khi đọc xong, để không ghi đè dữ liệu cũ bằng giá trị mặc định.
export default function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(key);
        if (alive && raw != null) {
          const parsed = JSON.parse(raw);
          // Dữ liệu hỏng hoặc sai kiểu thì bỏ qua và dùng giá trị mặc định
          if (!Array.isArray(initial) || Array.isArray(parsed)) setValue(parsed as T);
        }
      } catch (e) {
        // Đọc lỗi: dùng giá trị mặc định
      } finally {
        if (alive) setLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {});
  }, [key, value, loaded]);

  return [value, setValue, loaded] as const;
}