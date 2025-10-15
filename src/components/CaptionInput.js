import React, { useState } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';

const CaptionInput = ({ onCaptionChange }) => {
    const [caption, setCaption] = useState('');

    const handleCaptionChange = (text) => {
        setCaption(text);
        onCaptionChange(text);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Enter caption..."
                value={caption}
                onChangeText={handleCaptionChange}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        margin: 10,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        paddingHorizontal: 10,
    },
});

export default CaptionInput;