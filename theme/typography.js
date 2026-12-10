import { Platform } from 'react-native';

export const FONT_FAMILY = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: 'Inter, system-ui, sans-serif',
  default: 'sans-serif',
});

export const FONT_WEIGHT = {
  regular: '400',
  medium: '600',
  bold: '700',
  extraBold: '800',
};
