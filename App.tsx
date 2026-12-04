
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

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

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
  return (
    <SafeAreaProvider>
      <BarcodeScanner />
    </SafeAreaProvider>
  );
}

function BarcodeScanner(): ReactElement {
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
    const barcodeData: string = result.data;
    
    // The event handler stores the identified sequence of numbers directly in React's state.
    setBarcode(barcodeData);
  };

  // Resets the barcode and enables scanning again.
  const handleScanAgain = (): void => {
    setBarcode(null);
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

  // Displays the camera preview and barcode result.
  return (
    <SafeAreaView
      style={styles.cameraContainer}
      // The safe zones are taken into account along all four edges of the screen.
      edges={['top', 'bottom', 'left', 'right']}
    >
      <CameraView
        style={styles.camera}
        facing={CAMERA_FACING}
        barcodeScannerSettings={{
          barcodeTypes: BARCODE_TYPES,
        }}
        onBarcodeScanned={
          barcode === null ? handleBarcodeScanned : undefined
        }
      />

      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {barcode === null
            ? 'Scan an EAN barcode'
            // Use a template literal
            : `Barcode: ${barcode}`}
        </Text>
        
        {/* Conditional rendering */}
        {barcode !== null && (
          <View style={styles.buttonContainer}>
            <Button
              title="Scan Again"
              onPress={handleScanAgain}
              color="#2196F3"
            />
          </View>
        )}
      </View>
    </SafeAreaView>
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
  resultContainer: {
    backgroundColor: '#000000',
    padding: 24,
    alignItems: 'center',
    minHeight: 140,
    justifyContent: 'center',
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 16,
    width: '100%',
  },
});
