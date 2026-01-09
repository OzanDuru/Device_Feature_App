import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);

  // Bildirimlerin nasıl görüneceğini ayarlıyoruz
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  // Konum bilgisini alma fonksiyonu
  const getLocation = async () => {
    // Önce konum izni isteniyor
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert(
        'Location permission required', 
        'We need access to your location to show your GPS coordinates.'
      );
      return;
    }

    // Mevcut konum bilgisi alınıyor
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      setCoords(location.coords);

      // Bildirim izni isteniyor
      const notificationStatus = await Notifications.requestPermissionsAsync();
      
      if (notificationStatus.granted) {
        // Konum başarıyla alındığında bildirim gönderiliyor
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Location Retrieved',
            body: 'Your GPS location was successfully fetched.',
            data: { 
              latitude: location.coords.latitude, 
              longitude: location.coords.longitude 
            },
          },
          trigger: null, // Hemen gönder
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to get location. Please try again.');
      console.error('Location error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Get Current Location" onPress={getLocation} />
      {coords && (
        <View style={styles.coordsContainer}>
          <Text style={styles.coordsText}>
            Latitude: {coords.latitude.toFixed(6)}
          </Text>
          <Text style={styles.coordsText}>
            Longitude: {coords.longitude.toFixed(6)}
          </Text>
          {coords.accuracy && (
            <Text style={styles.accuracyText}>
              Accuracy: ±{coords.accuracy.toFixed(2)} meters
            </Text>
          )}
        </View>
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
  coordsContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
  },
  coordsText: {
    fontSize: 16,
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  accuracyText: {
    fontSize: 14,
    marginTop: 8,
    color: '#666',
    fontStyle: 'italic',
  },
});

