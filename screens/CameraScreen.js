import { View, Button, Image, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';

export default function CameraScreen() {
  const [imageUri, setImageUri] = useState(null);

  // Galeriden fotoğraf seçme fonksiyonu
  const pickImage = async () => {
    // İlk olarak medya galeri izni isteniyor
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission required', 'We need access to your gallery to pick photos.');
      return;
    }

    // Galeri açılıyor ve kullanıcı bir fotoğraf seçiyor
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    // Eğer kullanıcı iptal etmediyse, seçilen fotoğrafı gösteriyoruz
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      // Başarılı seçimde dokunsal geri bildirim veriyoruz
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  // Kamera ile fotoğraf çekme fonksiyonu
  const takePhoto = async () => {
    // Kamera izni isteniyor
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Camera permission required', 'We need access to your camera to take photos.');
      return;
    }

    // Kamera açılıyor ve fotoğraf çekiliyor
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    // Eğer kullanıcı fotoğraf çektiyse, gösteriyoruz
    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      // Başarılı çekimde bildirim tipinde dokunsal geri bildirim veriyoruz
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pick from Gallery" onPress={pickImage} />
      <Button title="Take Photo" onPress={takePhoto} />
      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.image} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 20,
  },
  image: {
    width: '100%',
    height: 300,
    marginTop: 20,
    borderRadius: 10,
    resizeMode: 'contain',
  },
});

