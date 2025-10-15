import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'photos:v1';

export async function getAllPhotos() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function addPhoto(photo) {
  const list = await getAllPhotos();
  list.unshift(photo);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}