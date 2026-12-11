import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useRef } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';
import { colors } from '../constants/colors';
import { ui } from '../constants/ui';
import { getObject } from '../data/objects';

export default function Share() {
  const { uri, id } = useLocalSearchParams<{ uri: string; id: string }>();
  const obj = getObject(id);
  const shotRef = useRef<ViewShot>(null);
  if (!obj) return null;

  async function share() {
    const fileUri = await shotRef.current?.capture?.();
    if (fileUri) await Sharing.shareAsync(fileUri, { mimeType: 'image/png', dialogTitle: 'Share result' });
  }

  const firstFact = obj.facts.split('.')[0] + '.';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8 }}>
        <Pressable onPress={() => router.back()} style={{ padding: 12 }}>
          <MaterialIcons name="arrow-back" size={24} color={colors.onSurface} />
        </Pressable>
        <Text style={{ fontSize: 22, color: colors.onSurface }}>Share result</Text>
      </View>
      <View style={{ flex: 1, padding: 24, paddingTop: 4, gap: 16 }}>
        <ViewShot ref={shotRef} options={{ format: 'png', quality: 1 }}>
          <View style={{ backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden', elevation: 4 }}>
            <Image source={{ uri }} style={{ height: 300 }} />
            <View style={{ padding: 16, gap: 6 }}>
              <Text style={{ fontSize: 22, color: colors.onSurface }}>{obj.commonName}</Text>
              <Text style={{ color: colors.onSurfaceVariant }}>{firstFact}</Text>
              <View style={{ height: 1, backgroundColor: colors.outline, marginVertical: 4 }} />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <MaterialIcons name="eco" size={18} color={colors.primary} />
                <Text style={{ fontSize: 12, fontWeight: '500', color: colors.primary }}>Identified with Garden Lens</Text>
              </View>
            </View>
          </View>
        </ViewShot>
        <Text style={{ fontSize: 12, color: colors.onSurfaceVariant }}>
          Only this card is shared. Nothing is sent until you choose an app.
        </Text>
        <View style={{ flex: 1 }} />
        <Pressable style={ui.filled} onPress={share}>
          <Text style={ui.filledText}>Share</Text>
        </Pressable>
        <Pressable style={ui.textBtn} onPress={() => router.back()}>
          <Text style={ui.outlinedText}>Cancel</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}