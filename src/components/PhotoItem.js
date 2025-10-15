import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

const PhotoItem = ({ photo }) => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: photo.path }} style={styles.image} />
            <Text style={styles.caption}>{photo.caption}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        alignItems: 'center',
    },
    image: {
        width: 300,
        height: 200,
        borderRadius: 10,
    },
    caption: {
        marginTop: 8,
        fontSize: 16,
        textAlign: 'center',
    },
});

export default PhotoItem;