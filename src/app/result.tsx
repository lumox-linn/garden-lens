import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ConfidenceChip } from '../components/ConfidenceChip';
import { colors } from '../constants/colors';
import { ui } from '../constants/ui';
import { getObject } from '../data/objects';

export default function Result() {
  const { uri, id, confidence } = useLocalSearchParams<{ uri: string; id: string; confidence: string }>();
  const obj = getObject(id);
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  if (!obj) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8 }}>
        <Pressable onPress={() => router.dismissAll()} style={{ padding: 12 }}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={{ fontSize: 22, color: colors.onSurface }}>Result</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 4, gap: 16 }}>
        <Image source={{ uri }} style={{ height: 200, borderRadius: 16 }} />
        <View style={ui.card}>
          <Text style={{ fontSize: 24, color: colors.onSurface }}>{obj.commonName}</Text>
          <Text style={{ fontSize: 16, fontStyle: 'italic', color: colors.onSurfaceVariant }}>{obj.scientificName}</Text>
          <ConfidenceChip confidence={Number(confidence)} />
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable style={[ui.filled, { flex: 1 }]} onPress={() => router.push({ pathname: '/info/[id]', params: { id: obj.id, uri } })}>
            <Text style={ui.filledText}>View details</Text>
          </Pressable>

          <Pressable style={ui.outlined} onPress={() => router.push({ pathname: '/share', params: { uri, id: obj.id } })}>
            <Text style={ui.outlinedText}>Share</Text>
          </Pressable>
        </View>
        {feedback ? (
          <Text style={{ color: colors.onSurfaceVariant }}>Thanks for your feedback!</Text>
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={{ flex: 1, color: colors.onSurfaceVariant }}>Was this correct?</Text>
            <Pressable style={[ui.filled, { backgroundColor: colors.primaryContainer }]} onPress={() => setFeedback('yes')}>
              <Text style={{ color: colors.onPrimaryContainer, fontWeight: '500' }}>Yes</Text>
            </Pressable>
            <Pressable style={ui.outlined} onPress={() => setFeedback('no')}>
              <Text style={ui.outlinedText}>No</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}