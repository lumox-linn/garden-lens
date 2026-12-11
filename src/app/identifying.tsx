import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, ImageBackground, Text, View } from 'react-native';
import { CONFIDENCE_THRESHOLD, NOT_RECOGNISED_BELOW, recognize } from '../lib/recognize';

export default function Identifying() {
  const { uri } = useLocalSearchParams<{ uri: string }>();

  useEffect(() => {
    let cancelled = false;
    recognize(uri)
      .then(preds => {
        if (cancelled) return;
        const top = preds[0];
        if (top.confidence >= CONFIDENCE_THRESHOLD)
          router.replace({ pathname: '/result', params: { uri, id: top.id, confidence: String(top.confidence) } });
        else if (top.confidence >= NOT_RECOGNISED_BELOW)
          router.replace({ pathname: '/matches', params: { uri, predictions: JSON.stringify(preds) } });
        else router.replace('/not-recognised');
      })
      .catch(() => router.replace('/not-recognised'));
    return () => { cancelled = true; };
  }, [uri]);

  return (
    <ImageBackground source={{ uri }} style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: 'rgba(16,20,16,0.72)', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32 }}>
        <ActivityIndicator size="large" color="#CDE8D2" />
        <Text style={{ color: '#fff', fontSize: 22 }}>Identifying…</Text>
        <Text style={{ color: '#fff', textAlign: 'center' }}>This happens on your phone. No internet needed.</Text>
      </View>
    </ImageBackground>
  );
}