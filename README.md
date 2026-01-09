# Device Features App

A React Native Expo application that demonstrates interaction with native device features including camera, gallery, location services, notifications, and haptic feedback.

## Student Information

- **Name:** Ozan Duru
- **Student ID:** 210408005

## Features

This app implements the following device features:

- 📷 **Camera Access** - Take photos using the device camera
- 🖼️ **Gallery Access** - Pick images from the device gallery
- 📍 **GPS Location** - Get current GPS coordinates
- 🔔 **Local Notifications** - Show notifications when location is retrieved
- 📳 **Haptic Feedback** - Provide tactile feedback on user actions
- 🔐 **Permission Handling** - Properly request and handle device permissions

## Screens

- **Home Screen** - Main navigation screen with buttons to access different features
- **Camera Screen** - Access camera and gallery to capture or select images
- **Location Screen** - Get current GPS location and trigger notifications

## Prerequisites

Before running this app, make sure you have:

- Node.js & npm installed
- Expo CLI installed (`npm install -g expo-cli`)
- Expo Go app installed on your phone (iOS or Android)
- A physical device for testing (some features don't work in the simulator)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/OzanDuru/Device_Feature_App.git
   cd Device_Feature_App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (iOS) or Camera app (Android)
   - The app will load on your device

## Dependencies

- `expo` - Expo SDK
- `react-native` - React Native framework
- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigator
- `expo-image-picker` - Camera and gallery access
- `expo-camera` - Camera API
- `expo-location` - Location/GPS services
- `expo-notifications` - Local notifications
- `expo-haptics` - Haptic feedback

## Usage

1. **Home Screen**: Navigate to different features using the buttons
2. **Camera Screen**: 
   - Tap "Pick from Gallery" to select an image from your gallery
   - Tap "Take Photo" to take a new photo with your camera
3. **Location Screen**: 
   - Tap "Get Current Location" to retrieve your GPS coordinates
   - A notification will appear when location is successfully retrieved

## Testing Checklist

- ✅ Camera permission requested correctly
- ✅ Gallery permission requested correctly
- ✅ Image displays after selection
- ✅ GPS permission requested correctly
- ✅ Coordinates displayed
- ✅ Notification appears
- ✅ Haptics trigger on success
- ✅ No crashes on denied permissions

## Notes

- All permissions are requested at runtime when needed
- The app handles permission denials gracefully
- Haptic feedback provides tactile confirmation for user actions
- Notifications are triggered automatically when location is retrieved

## Repository

GitHub: https://github.com/OzanDuru/Device_Feature_App.git

