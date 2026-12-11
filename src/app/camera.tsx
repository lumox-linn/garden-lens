import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../constants/colors';
import { pickFromGallery } from '../lib/pickImage';

export default function Camera() {
  const [permission, requestPermission] = useCameraPermissions();
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const cameraRef = useRef<CameraView>(null);

  if (!permission) return <View style={{ flex: 1, backgroundColor: '#000' }} />;

  // Permission screens (03a / 03b in Figma)
  if (!permission.granted) {
    const denied = !permission.canAskAgain;
    return (
      <SafeAreaView style={styles.permScreen}>
        <View style={[styles.permIcon, { backgroundColor: denied ? '#F9DEDC' : colors.primaryContainer }]}>
          <MaterialIcons name="photo-camera" size={40} color={denied ? colors.error : colors.onPrimaryContainer} />
        </View>
        <Text style={styles.permTitle}>{denied ? 'Camera access is turned off' : 'Allow camera access'}</Text>
        <Text style={styles.permText}>
          {denied
            ? 'To scan, turn on camera access for Garden Lens in your phone settings.'
            : 'Garden Lens needs your camera to take photos of plants and landmarks. Photos are processed on your phone and are never uploaded.'}
        </Text>
        <Pressable style={styles.filled} onPress={denied ? () => Linking.openSettings() : requestPermission}>
          <Text style={styles.filledText}>{denied ? 'Open Settings' : 'Allow camera'}</Text>
        </Pressable>
        <Pressable onPress={denied ? pickFromGallery : () => router.back()}>
          <Text style={styles.textBtn}>{denied ? 'Choose from gallery instead' : 'Not now'}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  async function takePhoto() {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    if (photo) router.push({ pathname: '/preview', params: { uri: photo.uri } });
  }

  // Camera screen (04 in Figma)
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" flash={flash} />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.topRow}>
          <Pressable style={styles.roundBtn} onPress={() => router.back()}>
            <MaterialIcons name="close" size={24} color="#fff" />
          </Pressable>
          <Pressable style={styles.roundBtn} onPress={() => setFlash(flash === 'off' ? 'on' : 'off')}>
            <MaterialIcons name={flash === 'off' ? 'flash-off' : 'flash-on'} size={24} color="#fff" />
          </Pressable>
        </View>
        <View style={styles.hint}>
          <Text style={{ color: '#fff' }}>Fill the frame with the plant or feature</Text>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.focus} />
        </View>
        <View style={styles.bottomBar}>
          <Pressable style={styles.roundBtn} onPress={pickFromGallery}>
            <MaterialIcons name="photo-library" size={24} color="#fff" />
          </Pressable>
          <Pressable style={styles.shutter} onPress={takePhoto}>
            <View style={styles.shutterInner} />
          </Pressable>
          <View style={{ width: 48 }} />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  permScreen: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  permIcon: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center' },
  permTitle: { fontSize: 24, color: colors.onSurface, textAlign: 'center' },
  permText: { fontSize: 16, color: colors.onSurfaceVariant, textAlign: 'center' },
  filled: { alignSelf: 'stretch', height: 48, borderRadius: 24, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  filledText: { color: colors.onPrimary, fontWeight: '500' },
  textBtn: { color: colors.primary, fontWeight: '500', padding: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 8 },
  roundBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center' },
  hint: { alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  focus: { width: 240, height: 240, borderRadius: 24, borderWidth: 2, borderColor: 'rgba(255,255,255,0.9)', borderStyle: 'dashed' },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 32, paddingVertical: 24, backgroundColor: 'rgba(0,0,0,0.6)' },
  shutter: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#fff' },
});