import React, { useEffect, useState } from 'react';
import { View, Button, Image, StyleSheet } from 'react-native';
import { Camera } from 'expo-camera';
import useCameraPermissions from '../hooks/useCameraPermissions';

const CameraView = ({ onPhotoCaptured }) => {
  const [cameraRef, setCameraRef] = useState(null);
  const [hasPermission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    if (hasPermission === false) {
      requestPermission();
    }
  }, [hasPermission]);

  const takePicture = async () => {
    if (cameraRef) {
      const photoData = await cameraRef.takePictureAsync();
      setPhoto(photoData);
      onPhotoCaptured(photoData);
    }
  };

  if (hasPermission === null) {
    return <View />;
  }
  if (hasPermission === false) {
    return <View><Text>No access to camera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} ref={ref => setCameraRef(ref)}>
        <View style={styles.buttonContainer}>
          <Button title="Take Photo" onPress={takePicture} />
        </View>
      </Camera>
      {photo && <Image source={{ uri: photo.uri }} style={styles.preview} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  buttonContainer: {
    flex: 0.1,
    alignItems: 'center',
  },
  preview: {
    width: '100%',
    height: 200,
    marginTop: 10,
  },
});

export default CameraView;