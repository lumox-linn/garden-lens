import { router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

export default function Preview() {
  const { uri } = useLocalSearchParams<{ uri: string }>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#101410' }}>
      <Image source={{ uri }} style={{ flex: 1 }} resizeMode="cover" />
      <View style={styles.panel}>
        <Text style={styles.title}>Use this photo?</Text>
        <Text style={styles.text}>Make sure the plant or feature is clear and in focus.</Text>
        <Pressable style={styles.filled} onPress={() => router.push({ pathname: '/identifying', params: { uri } })}>
          <Text style={styles.filledText}>Use photo</Text>
        </Pressable>
        <View style={styles.row}>
          <Pressable style={styles.outlined} onPress={() => router.back()}>
            <Text style={styles.outlinedText}>Retake</Text>
          </Pressable>
          <Pressable style={styles.outlinedPlain} onPress={() => router.dismissAll()}>
            <Text style={styles.outlinedText}>Discard</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  panel: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, gap: 12 },
  title: { fontSize: 22, color: colors.onSurface },
  text: { fontSize: 14, color: colors.onSurfaceVariant },
  filled: { height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  filledText: { color: colors.onPrimary, fontWeight: '500' },
  row: { flexDirection: 'row', gap: 8 },
  outlined: { flex: 1, height: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.outline, alignItems: 'center', justifyContent: 'center' },
  outlinedPlain: { flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' },
  outlinedText: { color: colors.primary, fontWeight: '500' },
});