import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@camera_notes_photos';

export const savePhoto = async (photo) => {
    try {
        const existingPhotos = await getPhotos();
        const updatedPhotos = [...existingPhotos, photo];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPhotos));
    } catch (error) {
        console.error('Error saving photo:', error);
    }
};

export const getPhotos = async () => {
    try {
        const photos = await AsyncStorage.getItem(STORAGE_KEY);
        return photos ? JSON.parse(photos) : [];
    } catch (error) {
        console.error('Error retrieving photos:', error);
        return [];
    }
};

export const deletePhoto = async (photoToDelete) => {
    try {
        const existingPhotos = await getPhotos();
        const updatedPhotos = existingPhotos.filter(photo => photo.path !== photoToDelete.path);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPhotos));
    } catch (error) {
        console.error('Error deleting photo:', error);
    }
};