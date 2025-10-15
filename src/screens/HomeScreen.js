import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image } from 'react-native';
import { getAllPhotos } from '../storage/photos';

export default function HomeScreen({ navigation }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener('focus', async () => {
      const data = await getAllPhotos();
      setItems(data);
    });
    return unsub;
  }, [navigation]);

  const renderItem = ({ item }) => {
    const src = item.base64
      ? { uri: `data:image/jpeg;base64,${item.base64}` }
      : item.uri
        ? { uri: item.uri }
        : null;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('PhotoDetail', { uri: item.uri, base64: item.base64, note: item.note })}
      >
        {src ? <Image source={src} style={styles.thumb} /> : null}
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={styles.note}>{item.note || '(Không có ghi chú)'}</Text>
          <Text style={styles.meta}>{new Date(item.createdAt).toLocaleString()}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách ảnh đã lưu</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddPhoto')}>
        <Text style={styles.addText}>+ Add Photo</Text>
      </TouchableOpacity>

      <FlatList
        data={items}
        keyExtractor={(it) => it.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={<Text>Chưa có ảnh nào.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#eef' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10, textAlign: 'center' },
  addBtn: { alignSelf: 'center', backgroundColor: '#2e7', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, marginBottom: 12 },
  addText: { color: '#000', fontWeight: '700' },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 8, padding: 10, alignItems: 'center', gap: 12 },
  thumb: { width: 64, height: 64, borderRadius: 6, backgroundColor: '#ddd' },
  note: { fontWeight: '600' },
  meta: { fontSize: 12, color: '#666' },
});