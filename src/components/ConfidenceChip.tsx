import { Text, View } from 'react-native';
import { confidenceLabel } from '../lib/recognize';

export function ConfidenceChip({ confidence }: { confidence: number }) {
  const high = confidence >= 0.85, mid = confidence >= 0.5;
  const bg = high ? '#CDE8D2' : mid ? '#FFF0C7' : '#E4EBE3';
  const fg = high ? '#0F3A1E' : mid ? '#5C4300' : '#5B645C';
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: bg, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: fg }} />
      <Text style={{ color: fg, fontWeight: '500' }}>{confidenceLabel(confidence)} · {Math.round(confidence * 100)}%</Text>
    </View>
  );
}