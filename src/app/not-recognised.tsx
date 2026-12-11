import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';
import { ui } from '../constants/ui';

export default function NotRecognised() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, padding: 24, gap: 16 }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: '#F9DEDC', alignItems: 'center', justifyContent: 'center' }}>
          <MaterialIcons name="error" size={40} color={colors.error} />
        </View>
        <Text style={{ fontSize: 24, color: colors.onSurface, textAlign: 'center' }}>Not recognised, try again</Text>
        <Text style={{ fontSize: 16, color: colors.onSurfaceVariant, textAlign: 'center' }}>
          The photo may be too blurry, or this may not be part of our Gardens collection.
        </Text>
        <View style={[ui.card, { alignSelf: 'stretch' }]}>
          <Text style={{ fontWeight: '500', color: colors.onSurface }}>Photo tips</Text>
          {['Hold your phone steady', 'Fill the frame with one flower, leaf or feature', 'Take the photo in good light'].map(t => (
            <Text key={t} style={{ color: colors.onSurfaceVariant }}>✓ {t}</Text>
          ))}
        </View>
      </View>
      <Pressable style={ui.filled} onPress={() => router.replace('/camera')}>
        <Text style={ui.filledText}>Try again</Text>
      </Pressable>
      <Pressable style={ui.textBtn} onPress={() => router.dismissAll()}>
        <Text style={ui.outlinedText}>Back to home</Text>
      </Pressable>
    </SafeAreaView>
  );
}