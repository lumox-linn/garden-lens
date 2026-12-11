import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';

export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Garden Lens</Text>
        <Text style={styles.subtitle}>Singapore Botanic Gardens</Text>
      </View>

      <View style={styles.body}>
        <Pressable style={styles.scan} onPress={() => router.push('/camera')}>
          <MaterialIcons name="photo-camera" size={56} color={colors.onPrimary} />
        </Pressable>
        <Text style={styles.scanLabel}>Tap to scan</Text>
        <Text style={styles.hint}>Point at a plant, flower or architectural feature.</Text>

        <Pressable style={styles.outlined} onPress={() => router.push('/camera')}>
          <Text style={styles.outlinedText}>Choose from gallery</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 24, paddingTop: 8 },
  title: { fontSize: 22, color: colors.onSurface },
  subtitle: { fontSize: 14, color: colors.onSurfaceVariant },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  scan: {
    width: 168, height: 168, borderRadius: 84, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', elevation: 6,
  },
  scanLabel: { fontSize: 16, fontWeight: '500', color: colors.onSurface },
  hint: { fontSize: 14, color: colors.onSurfaceVariant, textAlign: 'center' },
  outlined: {
    alignSelf: 'stretch', height: 48, borderRadius: 24, borderWidth: 1,
    borderColor: colors.outline, alignItems: 'center', justifyContent: 'center',
  },
  outlinedText: { color: colors.primary, fontWeight: '500' },
});