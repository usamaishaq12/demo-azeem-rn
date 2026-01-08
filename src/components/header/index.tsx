import React, { ReactNode } from "react";
import { StyleSheet, View, StyleProp, ViewStyle } from "react-native";
import { SmallText } from "~components/text";
import { AppColors } from "~utils";
import { moderateScaleHorizontal, moderateScaleVertical } from "~utils/responsiveSizes";

interface HeaderProps {
  children?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

const Header: React.FC<HeaderProps> = ({ children = "", containerStyle }) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <SmallText color={AppColors.white}>{children}</SmallText>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.primary,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: moderateScaleVertical(24),
  },
});
