import * as FileSystem from 'expo-file-system';
import * as ImageManipulator from 'expo-image-manipulator';
import { Platform } from 'react-native';

// Nén ảnh về chiều rộng ~1024 và trả về { uri, base64, mime }
export async function ensureBase64Compressed(uri, base64) {
  const manip = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 1024 } }],
    { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG, base64: true }
  );
  return { uri: manip.uri, base64: manip.base64, mime: 'image/jpeg' };
}

// Fallback: đọc URI thành base64 (nếu cần)
export async function uriToBase64(uri) {
  if (Platform.OS === 'web') {
    const res = await fetch(uri);
    const blob = await res.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob); // quan trọng: thực sự đọc blob
    });
    return String(dataUrl).split(',')[1];
  }
  return await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
}