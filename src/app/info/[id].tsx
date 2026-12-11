import { MaterialIcons } from '@expo/vector-icons';
import { useNetInfo } from '@react-native-community/netinfo';
import { router, useLocalSearchParams } from 'expo-router';
import { ImageBackground, Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../constants/colors';
import { ui } from '../../constants/ui';
import { getObject } from '../../data/objects';

export default function Info() {
  const { id, uri } = useLocalSearchParams<{ id: string; uri?: string }>();
  const obj = getObject(id);
  const net = useNetInfo();
  const offline = net.isConnected === false;
  if (!obj) return null;

  const open = (url: string) => { if (!offline) Linking.openURL(url); };

  const heroContent = (
    <View style={{ flex: 1, padding: 12, justifyContent: 'space-between' }}>
      <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' }}>
        <MaterialIcons name="arrow-back" size={24} color="#fff" />
      </Pressable>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 }}>
        <MaterialIcons name="cloud-done" size={18} color={colors.primary} />
        <Text style={{ fontSize: 12, fontWeight: '500', color: colors.onSurface }}>Available offline</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView>
        {uri ? (
          <ImageBackground source={{ uri }} style={{ height: 200 }}>{heroContent}</ImageBackground>
        ) : (
          <View style={{ height: 200, backgroundColor: colors.primaryContainer }}>
            <MaterialIcons name="eco" size={64} color={colors.primary} style={{ position: 'absolute', alignSelf: 'center', top: 68 }} />
            {heroContent}
          </View>
        )}

        <View style={{ padding: 24, gap: 12 }}>
          {offline && (
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: '#FFF0C7', borderRadius: 12, padding: 12 }}>
              <MaterialIcons name="wifi-off" size={24} color="#5C4300" />
              <Text style={{ flex: 1, color: '#5C4300' }}>You're offline. Learn more links and web search need an internet connection.</Text>
            </View>
          )}
          <View>
            <Text style={{ fontSize: 24, color: colors.onSurface }}>{obj.commonName}</Text>
            <Text style={{ fontSize: 16, fontStyle: 'italic', color: colors.onSurfaceVariant }}>{obj.scientificName}</Text>
            <Text style={{ color: colors.onSurfaceVariant }}>Family: {obj.family}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: colors.primaryContainer, borderRadius: 12, padding: 12 }}>
            <MaterialIcons name="place" size={24} color={colors.onPrimaryContainer} />
            <View>
              <Text style={{ fontSize: 12, color: colors.onPrimaryContainer }}>Where to find it</Text>
              <Text style={{ fontSize: 16, fontWeight: '500', color: colors.onPrimaryContainer }}>{obj.location}</Text>
            </View>
          </View>
          <Text style={{ fontSize: 16, fontWeight: '500', color: colors.onSurface }}>About</Text>
          <Text style={{ color: colors.onSurfaceVariant, lineHeight: 20 }}>{obj.facts}</Text>

          <Text style={{ fontSize: 16, fontWeight: '500', color: colors.onSurface }}>Learn more</Text>
          {obj.links.map(l => (
            <Pressable key={l.url} onPress={() => open(l.url)} style={[ui.card, { flexDirection: 'row', alignItems: 'center', opacity: offline ? 0.38 : 1 }]}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.onSurface }}>{obj.commonName} – {l.name}</Text>
                <Text style={{ fontSize: 12, color: colors.onSurfaceVariant }}>Source: {l.name}</Text>
              </View>
              <MaterialIcons name="open-in-new" size={20} color={colors.primary} />
            </Pressable>
          ))}

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable
              style={[ui.outlined, { flex: 1, opacity: offline ? 0.38 : 1 }]}
              onPress={() => open('https://www.google.com/search?q=' + encodeURIComponent(obj.commonName))}>
              <Text style={ui.outlinedText}>Search the web</Text>
            </Pressable>
            {uri && (
              <Pressable style={ui.filled} onPress={() => router.push({ pathname: '/share', params: { uri, id: obj.id } })}>
                <Text style={ui.filledText}>Share</Text>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}