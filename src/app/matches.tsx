import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConfidenceChip } from '../components/ConfidenceChip';
import { colors } from '../constants/colors';
import { ui } from '../constants/ui';
import { getObject } from '../data/objects';
import type { Prediction } from '../lib/recognize';

export default function Matches() {
  const { uri, predictions } = useLocalSearchParams<{ uri: string; predictions: string }>();
  const preds: Prediction[] = JSON.parse(predictions ?? '[]');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8 }}>
        <Pressable onPress={() => router.dismissAll()} style={{ padding: 12 }}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={{ fontSize: 22, color: colors.onSurface }}>Possible matches</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 4, gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <Image source={{ uri }} style={{ width: 64, height: 64, borderRadius: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '500', color: colors.onSurface }}>We're not sure. Is it one of these?</Text>
            <Text style={{ color: colors.onSurfaceVariant }}>Tap the one that matches your photo.</Text>
          </View>
        </View>
        {preds.map(p => {
          const o = getObject(p.id);
          if (!o) return null;
          return (
            <Pressable key={p.id} style={ui.card} onPress={() => router.push({ pathname: '/info/[id]',params: { id: o.id, uri } })}>
              <Text style={{ fontSize: 16, fontWeight: '500', color: colors.onSurface }}>{o.commonName}</Text>
              <Text style={{ fontStyle: 'italic', color: colors.onSurfaceVariant }}>{o.scientificName}</Text>
              <ConfidenceChip confidence={p.confidence} />
            </Pressable>
          );
        })}
        <Pressable style={ui.outlined} onPress={() => router.replace('/not-recognised')}>
          <Text style={ui.outlinedText}>None of these</Text>
        </Pressable>
        <Pressable style={ui.textBtn} onPress={() => router.replace('/camera')}>
          <Text style={ui.outlinedText}>Try another photo</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}