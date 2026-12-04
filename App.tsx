
import { useState } from 'react';
import type { ReactElement } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Linking,
} from 'react-native';

// Expo Camera's imports
import {
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import type {
  CameraType,
  PermissionResponse,
  BarcodeType,
  BarcodeScanningResult,
} from 'expo-camera';

const CAMERA_FACING: CameraType = 'back';

const BARCODE_TYPES: BarcodeType[] = [
  'ean13',
  'ean8',
];

export default function App(): ReactElement {
  const [barcode, setBarcode] = useState<string | null>(null);
  // useCameraPermissions hook
  const [permission, requestPermission]: [
    PermissionResponse | null,
    () => Promise<PermissionResponse>,
    () => Promise<PermissionResponse>
  ] = useCameraPermissions();

  // Requests permission to use the camera.
  const handleRequestPermission = async (): Promise<void> => {
    await requestPermission();
  };

  // Opens the application settings.
  const handleOpenSettings = async (): Promise<void> => {
    await Linking.openSettings();
  };

  // Handles a detected barcode.
  const handleBarcodeScanned = (
    // Function parameter typing
    result: BarcodeScanningResult
  ): void => {
    // Barcode information
    const barcodeType: string = result.type;
    const barcodeData: string = result.data;
    
    // Printing to the console
    console.log('Barcode type:', barcodeType);
    console.log('Barcode data:', barcodeData);
  };

  // Waits for the permission status to load.
  if (permission === null) {
    return (
      <View style={styles.container}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  // Handles missing camera permission.
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Barcode Scanner</Text>

        <Text style={styles.message}>
          Camera permission is required to scan barcodes.
        </Text>

        {/* Requesting access again */}
        {permission.canAskAgain ? (
          <Button
            title="Grant Permission"
            onPress={handleRequestPermission}
          />
        ) : (
          <Button
            title="Open Settings"
            onPress={handleOpenSettings}
          />
        )}
      </View>
    );
  }

  // Displays the camera preview and scans barcodes.
  return (
    <View style={styles.cameraContainer}>
      <CameraView
        style={styles.camera}
        facing={CAMERA_FACING}
        barcodeScannerSettings={{
          barcodeTypes: BARCODE_TYPES,
        }}
        onBarcodeScanned={handleBarcodeScanned}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camera: {
    flex: 1,
  },
});
