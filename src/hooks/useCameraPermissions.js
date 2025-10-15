import { useEffect, useState } from 'react';
import { Camera } from 'expo-camera';

const useCameraPermissions = () => {
  const [permission, setPermission] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermission(status === 'granted');
    })();
  }, []);

  return permission;
};

export default useCameraPermissions;