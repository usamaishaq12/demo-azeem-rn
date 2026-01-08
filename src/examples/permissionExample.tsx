import React, { useEffect } from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { ScreenWrapper } from '~components';
import { usePermissions } from '~hooks/usePermissions';

export default function PermissionExample() {
   const cameraPermission = usePermissions('camera');
   const locationPermission = usePermissions('location');

   useEffect(() => {
      // Check camera permission on mount
      cameraPermission.requestPermission();
   }, []);

   const handleLocationPermission = async () => {
      await locationPermission.requestPermission();
   };

   const openPermissionSettings = async () => {
      Alert.alert(
         'Permission Required',
         'Location permission is required to use this feature. Please enable it in the app settings.',
         [
            { text: 'Cancel', style: 'cancel' },
            {
               text: 'Open Settings',
               onPress: locationPermission.openAppSettings,
            },
         ],
      );
   };

   const handleManualCheck = async () => {
      await cameraPermission.checkPermission(); // Manually re-check permission status
      Alert.alert(
         'Permission Status',
         `Current Status: ${cameraPermission.status}`,
      );
   };

   return (
      <ScreenWrapper>
         <View style={{ padding: 20 }}>
            <Text>Camera Permission: {cameraPermission.status}</Text>
            <Text>Location Permission: {locationPermission.status}</Text>

            <Button
               title="Request Location Permission"
               onPress={handleLocationPermission}
            />
            <Button
               title="Open location Permission App Settings"
               onPress={openPermissionSettings}
            />

            <Button
               title="Check Camera Permission"
               onPress={handleManualCheck}
            />
         </View>
      </ScreenWrapper>
   );
}
