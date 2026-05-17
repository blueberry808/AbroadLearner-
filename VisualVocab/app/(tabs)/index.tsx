import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ScanScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text>We need camera permission</Text>
        <TouchableOpacity onPress={requestPermission}>
          <Text>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* TOP BAR */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Visual Vocab</Text>
        <Text style={styles.headerLang}> Korean</Text>
        <Text style={styles.headerSettings}>⚙️</Text>
      </View>

      {/* CAMERA - takes all remaining space */}
      <CameraView style={styles.camera} facing={facing}>
        <View style={styles.captureRow}>
          <TouchableOpacity style={styles.captureBtn} onPress={() => {}}>
            <Text>📷</Text>
          </TouchableOpacity>
        </View>
      </CameraView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                    // fills whole screen
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',       // items side by side
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 52,             // clears status bar
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  headerLang: { fontSize: 14, color: '#2563EB' },
  headerSettings: { fontSize: 20 },
  camera: {
    flex: 1,                    // takes ALL remaining space after header
    justifyContent: 'flex-end', // pushes children to bottom
  },
  captureRow: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});