import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addPhoto } from '../storage/photos';

export default function PhotoDetailScreen({ route, navigation }) {
  const uri = route?.params?.uri;
  const base64 = route?.params?.base64;
  const initialNote = route?.params?.note ?? '';
  const [note, setNote] = useState(initialNote);

  useEffect(() => {
    // nếu có uri cũ thì load note đã lưu (không bắt buộc)
    const load = async () => {
      if (!uri) return;
      const saved = await AsyncStorage.getItem(`note:${uri}`);
      if (saved != null) setNote(saved);
    };
    load();
  }, [uri]);

  const saveAll = async () => {
    try {
      if (!base64 && !uri) {
        Alert.alert('Thiếu dữ liệu', 'Không có ảnh để lưu.');
        return;
      }
      const photo = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        note,
        base64,
        uri,
        mime: 'image/jpeg',
      };
      await addPhoto(photo);
      if (uri) await AsyncStorage.setItem(`note:${uri}`, note);

      // Quay về Home để hiển thị danh sách (Home đã refresh onFocus)
      navigation.navigate('Home');
    } catch (e) {
      Alert.alert('Lỗi khi lưu', 'Ảnh có thể quá lớn. Hãy thử chụp lại hoặc upload ảnh nhỏ hơn.');
    }
  };

  const source = base64
    ? { uri: `data:image/jpeg;base64,${base64}` }
    : uri
      ? { uri }
      : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photo Detail</Text>
      {source ? <Image source={source} style={styles.image} /> : <Text>Chưa có ảnh</Text>}

      <TextInput
        placeholder="Ghi chú..."
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />

      <TouchableOpacity onPress={saveAll} style={styles.btn}>
        <Text style={styles.btnText}>Lưu</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fee', padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  image: { width: 320, height: 320, borderRadius: 8, resizeMode: 'cover', borderWidth: 1, borderColor: '#ccc' },
  input: { width: 320, padding: 10, borderWidth: 1, borderColor: '#aaa', borderRadius: 8, backgroundColor: '#fff' },
  btn: { backgroundColor: '#2e7', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  btnText: { color: '#000', fontWeight: '700' },
});