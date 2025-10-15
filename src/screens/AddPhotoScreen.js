import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput, Platform, Dimensions } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { ensureBase64Compressed, uriToBase64 } from '../utils/image';

const CAMERA_MAX_WIDTH = 420; // giới hạn kích thước khung camera

export default function AddPhotoScreen({ navigation }) {
  const cameraRef = useRef(null);
  const [hasPerm, setHasPerm] = useState(null);
  const [type, setType] = useState(CameraType.back);
  const [note, setNote] = useState('');

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPerm(status === 'granted');
      if (status !== 'granted') {
        Alert.alert('Thiếu quyền', 'Hãy cấp quyền Camera cho trình duyệt/thiết bị (Site settings → Camera → Allow).');
      }
    })();
  }, []);

  const navigateWithAsset = async ({ uri, base64 }) => {
    // Bảo đảm luôn có base64 và ảnh đã nén
    let data = null;
    try {
      const ensured = await ensureBase64Compressed(uri, base64 ?? (await uriToBase64(uri)));
      data = ensured;
    } catch {
      // Nếu nén lỗi, vẫn cố gắng dùng base64 hiện có
      const b64 = base64 ?? (await uriToBase64(uri));
      data = { uri, base64: b64, mime: 'image/jpeg' };
    }
    navigation.navigate('PhotoDetail', { uri: data.uri, base64: data.base64, note });
  };

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.9,
        base64: true,
        skipProcessing: Platform.OS !== 'web',
      });
      if (!photo?.uri) throw new Error('No photo');
      await navigateWithAsset({ uri: photo.uri, base64: photo.base64 });
    } catch (e) {
      Alert.alert('Lỗi', 'Không chụp được ảnh. Kiểm tra quyền Camera hoặc thử trình duyệt khác.');
    }
  };

  const pickFromLibrary = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Thiếu quyền', 'Cần quyền truy cập thư viện ảnh.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: true,
    });
    if (!result.canceled) {
      const asset = result.assets?.[0];
      if (asset?.uri) await navigateWithAsset({ uri: asset.uri, base64: asset.base64 });
    }
  };

  const screenW = Dimensions.get('window').width;
  const cameraW = Math.min(screenW - 32, CAMERA_MAX_WIDTH);

  if (hasPerm === null) return <View style={styles.center}><Text>Đang xin quyền camera...</Text></View>;
  if (hasPerm === false) return <View style={styles.center}><Text>Không có quyền camera.</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thêm ảnh</Text>

      <TextInput
        placeholder="Nhập ghi chú cho ảnh..."
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />

      <View style={styles.previewWrap}>
        <Camera ref={cameraRef} style={[styles.camera, { width: cameraW }]} type={type} ratio="4:3" />
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#ccc' }]}
          onPress={() => setType(t => (t === CameraType.back ? CameraType.front : CameraType.back))}
        >
          <Text style={styles.btnText}>Đổi camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={takePhoto}>
          <Text style={styles.btnText}>Chụp ảnh</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={pickFromLibrary}>
          <Text style={styles.btnText}>Upload ảnh</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: '#fafafa' },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  input: { width: '100%', padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff' },
  previewWrap: { alignItems: 'center', justifyContent: 'center' },
  camera: { aspectRatio: 3/4, borderRadius: 12, overflow: 'hidden' }, // chỉ set width động, giữ tỷ lệ
  row: { flexDirection: 'row', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 },
  btn: { backgroundColor: '#2e7', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: '#000', fontWeight: '700' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});