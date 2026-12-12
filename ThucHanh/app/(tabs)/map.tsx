import { Platform } from 'react-native';

// Trên web không nạp react-native-maps (nó chỉ chạy trên điện thoại / giả lập)
const MapScreen =
  Platform.OS === 'web'
    ? require('../../screens/MapScreen.web').default
    : require('../../screens/MapScreen').default;

export default MapScreen;