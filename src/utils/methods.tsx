import { PermissionsAndroid } from "react-native";
import Toast, {
  BaseToast,
  ErrorToast,
  ToastProps,
} from "react-native-toast-message";
import React from 'react'
import { moderateScaleHorizontal, moderateScaleVertical } from "./responsiveSizes";
const showMessage = (
  type: "success" | "error" | "info",
  message = "",
  description = ""
): void => {
  Toast.show({
    text1: message,
    text2: description,
    type,
    position: "top",
  });
};

const successMessage = (description = "", message = "Success") =>
  showMessage("success", message, description);
const errorMessage = (description = "", message = "Error") =>
  showMessage("error", message, description);
const warningMessage = (description = "", message = "Warning") =>
  showMessage("info", message, description);

//for camera permissions request
const requestCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: "Camera Permission",
        message:
          "This App needs access to your camera " +
          "so you can take awesome pictures.",
        buttonNeutral: "Ask Me Later",
        buttonNegative: "Cancel",
        buttonPositive: "OK",
      }
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log("You can use the camera");
    } else {
      console.log("Camera permission denied");
    }
  } catch (err) {
    console.warn(err);
  }
};

const GlobalMethods = {
  errorMessage,
  successMessage,
  warningMessage,
  requestCameraPermission,
};

const commonStyles = {
  container: {
    borderLeftWidth: 0,
    width: moderateScaleHorizontal(368),
    marginTop: moderateScaleVertical(24),
    backgroundColor: undefined, // Set in component-specific styles
  },
  contentContainer: { paddingHorizontal: 15 },
  text1: { fontSize: 17, color: "white" },
  text2: { fontSize: 15, color: "white" },
};

export const toastConfig = {
  success: (props: ToastProps) => (
    <BaseToast
      {...props}
      style={{ ...commonStyles.container, backgroundColor: "green" }}
      contentContainerStyle={commonStyles.contentContainer}
      text1Style={commonStyles.text1}
      text2Style={commonStyles.text2}
    />
  ),
  error: (props: ToastProps) => (
    <ErrorToast
      {...props}
      style={{ ...commonStyles.container, backgroundColor: "red" }}
      contentContainerStyle={commonStyles.contentContainer}
      text1Style={commonStyles.text1}
      text2Style={commonStyles.text2}
    />
  ),
};

export default GlobalMethods;
