import { CameraView, CameraType, useCameraPermissions} from 'expo-camera';
import { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Touchable } from 'react-native';


export default function ScanScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const ref = useRef(null)

  _takePhoto = async () => {
    const photo = await ref.current.takePictureAsync()
    console.debug(photo)
  }
  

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

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Visual Vocab</Text>
        <Text style={styles.headerTitle}> Korean</Text>
        <Text style={styles.headerSettings}>⚙️</Text>
        <TouchableOpacity style={styles.captureBtn} onPress={() => {}}>
          <Text>🔄</Text> 
          </TouchableOpacity>
      </View>
      
      {/* CAMERA - takes all remaining space  - does it even do anyything right now?*/}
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
    flex: 1,                    
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',     
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 52,             
    paddingBottom: 12,
    backgroundColor: '#f09999',
  },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  headerLang: { fontSize: 14, color: '#2563EB' },
  headerSettings: { fontSize: 20 },
  camera: {
    flex: 1,                    
    justifyContent: 'flex-end', 
  },
  captureRow: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(236, 223, 223, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});