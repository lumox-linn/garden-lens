import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';

export async function pickFromGallery() {
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
  if (!result.canceled) {
    router.push({ pathname: '/preview', params: { uri: result.assets[0].uri } });
  }
}