import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const ui = StyleSheet.create({
  filled: { height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  filledText: { color: colors.onPrimary, fontWeight: '500' },
  outlined: { height: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.outline, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  outlinedText: { color: colors.primary, fontWeight: '500' },
  textBtn: { height: 48, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.outline, padding: 16, gap: 6 },
});