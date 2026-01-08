import { useState, useCallback } from 'react';
import { Platform } from 'react-native';
import {
   PERMISSIONS,
   RESULTS,
   check,
   request,
   openSettings,
} from 'react-native-permissions';

type PermissionType =
   | 'camera'
   | 'photoLibrary'
   | 'location'
   | 'microphone'
   | 'storage';

type PermissionStatus =
   | 'unavailable'
   | 'denied'
   | 'blocked'
   | 'granted'
   | 'limited';

interface PermissionResponse {
   status: PermissionStatus;
   isGranted: boolean;
   requestPermission: () => Promise<void>;
   checkPermission: () => Promise<void>;
   openAppSettings: () => Promise<void>;
}

export const usePermissions = (
   permissionType: PermissionType,
): PermissionResponse => {
   const [status, setStatus] = useState<PermissionStatus>('unavailable');

   const getPermissionKey = (): string => {
      switch (permissionType) {
         case 'camera':
            return Platform.select({
               ios: PERMISSIONS.IOS.CAMERA,
               android: PERMISSIONS.ANDROID.CAMERA,
            })!;
         case 'photoLibrary':
            return Platform.select({
               ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
               android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
            })!;
         case 'location':
            return Platform.select({
               ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
               android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
            })!;
         case 'microphone':
            return Platform.select({
               ios: PERMISSIONS.IOS.MICROPHONE,
               android: PERMISSIONS.ANDROID.RECORD_AUDIO,
            })!;
         case 'storage':
            return Platform.select({
               ios: PERMISSIONS.IOS.PHOTO_LIBRARY, // iOS doesn't have a separate storage permission
               android: PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
            })!;
         default:
            throw new Error('Invalid permission type');
      }
   };

   const checkPermission = useCallback(async () => {
      const permission: string | any = getPermissionKey();
      const result = await check(permission);
      setStatus(result);
   }, [permissionType]);

   const requestPermission = useCallback(async () => {
      const permission: string | any = getPermissionKey();
      const result = await request(permission);
      setStatus(result);
   }, [permissionType]);

   const openAppSettings = useCallback(async () => {
      await openSettings();
   }, []);

   const isGranted = status === RESULTS.GRANTED;

   return {
      status,
      isGranted,
      requestPermission,
      openAppSettings,
      checkPermission,
   };
};
