import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import { Image } from 'react-native-image-crop-picker';
import { useSelector } from 'react-redux';
import {
  Button,
  FilePickerModal,
  Header,
  ScreenWrapper,
  SettingModal,
  SmallText,
} from '~components';
import Avatar from '~components/avatar';
import { FilePickerModalRef } from '~components/file-picker-modal';
import { SettingModalRef } from '~components/setting-modal';
import { selectUserMeta } from '~redux/slices/user';
import { AppColors, CommonStyles } from '~utils';
import GlobalMethods from '~utils/methods';
import styles from './styles';

export default function Home() {
  // Hooks
  const userInfo = useSelector(selectUserMeta); // Get user metadata from Redux store

  // Ref
  const showSettingModalRef = useRef<SettingModalRef | null>(null); // Ref for controlling the SettingModal
  const showImagePickerRef = useRef<FilePickerModalRef | null>(null); // Ref for controlling the FilePickerModal

  // States
  const [profilePicture, setProfilePicture] = useState<string | null>(null); // Stores the selected profile picture

  // Functions

  // Function to handle picture selection from file picker
  const pictureSelection = (value: Image | Image[]) => {
    if (typeof value === 'object' && 'path' in value) {
      setProfilePicture(value.path); // Update state with selected image path
    }
  };

  return (
    <ScreenWrapper
      statusBarColor={AppColors.primary}
      barStyle="light-content"
      scrollEnabled
    >
      {/* Header Component */}
      <Header>Dashboard</Header>

      {/* Main content container */}
      <View style={styles.mainViewContainer}>
        {/* Avatar with optional profile picture and edit option */}
        <Avatar
          source={profilePicture ? { uri: profilePicture } : undefined}
          showEdit
          onPress={() => {
            GlobalMethods.requestCameraPermission(); // Request camera permission when avatar is pressed
            showImagePickerRef.current?.show(); // Show the image picker modal
          }}
        />
        {/* User Information */}
        <View style={CommonStyles.marginTop_4}>
          <SmallText>{userInfo?.name}</SmallText>
          <SmallText>{userInfo?.email}</SmallText>
        </View>
        {/* Settings Button */}
        <Button
          variant="secondary"
          buttonTextColor={AppColors.white}
          onPress={() => {
            showSettingModalRef.current?.show(); // Show the settings modal on button press
          }}
        >
          Settings
        </Button>
      </View>
      {/* Modals */}
      <SettingModal ref={showSettingModalRef} />
      <FilePickerModal
        ref={showImagePickerRef}
        onFilesSelected={pictureSelection}
      />
    </ScreenWrapper>
  );
}
