import React, { FC, ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextStyle } from "react-native";
import { AppColors } from "~utils";
import { textScale } from "~utils/responsiveSizes";

interface TextProps {
  children: ReactNode;
  size?: number;
  textAlign?: "auto" | "left" | "right" | "center" | "justify";
  color?: string;
  textStyles?: any;
  textProps?: any; // You can replace `any` with specific Text component props
  onPress?: (() => void) | undefined;
  textDecorationLine?:
    | "none"
    | "underline"
    | "line-through"
    | "underline line-through";
}

const CustomText: FC<TextProps> = ({
  children,
  size = 18,
  textAlign = "auto",
  color = AppColors.black,
  textStyles,
  textProps,
  onPress,
  textDecorationLine = "none",
}) => {
  const styles = StyleSheet.create({
    text: {
      fontSize: textScale(size),
      color: color,
      textAlign: textAlign,
      textDecorationLine: textDecorationLine,
    },
  });

  return (
    <Pressable disabled={!onPress} onPress={onPress}>
      <Text style={[styles.text, textStyles]} {...textProps}>
        {children}
      </Text>
    </Pressable>
  );
};

export const LargeText: FC<TextProps> = (props) => (
  <CustomText {...props} size={props?.size || 26} />
);
export const MediumText: FC<TextProps> = (props) => (
  <CustomText {...props} size={props?.size || 18} />
);
export const SmallText: FC<TextProps> = (props) => (
  <CustomText {...props} size={props?.size || 16} />
);
export const UnderLineText: FC<TextProps> = (props) => (
  <CustomText
    {...props}
    size={props?.size || 18}
    textDecorationLine="underline"
  />
);

export default CustomText;
