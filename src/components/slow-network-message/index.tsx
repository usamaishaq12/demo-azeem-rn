import React from "react";
import { View } from "react-native";
import { useSelector } from "react-redux";
import { WifiSvg } from "~assets/svg";
import { selectIsInternetReachable } from "~redux/slices/config";
import { AppColors } from "~utils";
import styles from "./styles";
import { SmallText } from "~components/text";
const SlowNetWorkMessage = () => {
  const isInternetReachable = useSelector(selectIsInternetReachable);
  if (!isInternetReachable)
    return (
      <View style={styles.waitingMessage}>
        <WifiSvg />
        <SmallText
          color={AppColors.yellow}
          size={3.6}
          containerStyle={styles.text}
        >
          Poor connection detected. Please ensure a stable connection for
          optimal app performance
        </SmallText>
      </View>
    );
};

export default SlowNetWorkMessage;
