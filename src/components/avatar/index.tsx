import React, { useMemo, FC } from "react";
import {
  Image,
  Pressable,
  View,
  ImageSourcePropType,
  ViewStyle,
  ImageStyle,
} from "react-native";
import styles from "./styles";
import { AppColors } from "~utils";
import { EditPen } from "~assets/svg";
import { moderateScaleHorizontal } from "~utils/responsiveSizes";

interface AvatarProps {
  source?: ImageSourcePropType;
  onPress?: () => void;
  variant?: "primary" | "secondary";
  withShadow?: boolean;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  size?: number;
  showEdit?: boolean;
}

const Avatar: FC<AvatarProps> = ({
  source,
  onPress,
  variant = "primary",
  withShadow = true,
  containerStyle = {},
  imageStyle = {},
  size = 120,
  showEdit = false,
}) => {
  const getStyles = useMemo(() => {
    return {
      containerStyleSecondary: {
        height: moderateScaleHorizontal(size + 16),
        width: moderateScaleHorizontal(size + 16),
      },
      containerStylePrimary: {
        height: moderateScaleHorizontal(size),
        width: moderateScaleHorizontal(size),
      },
      imageStyle: {
        height: moderateScaleHorizontal(size),
        width: moderateScaleHorizontal(size),
        borderRadius: moderateScaleHorizontal(100),
        borderColor: AppColors.white,
        backgroundColor: AppColors.white,
      },
      imageContainer: {
        ...(variant === "secondary"
          ? styles.secondaryContainer
          : styles.primaryContainer),
      },
    };
  }, [size, withShadow]);

  return (
    <View
      style={[
        variant === "secondary"
          ? getStyles.containerStyleSecondary
          : getStyles.containerStylePrimary,
        styles.container,
        containerStyle,
      ]}
    >
      {source && (
        <Image
          source={source}
          resizeMode="cover"
          style={[getStyles.imageStyle, imageStyle]}
        />
      )}
      {showEdit && (
        <Pressable style={styles.editButton} onPress={onPress}>
          <EditPen />
        </Pressable>
      )}
    </View>
  );
};

export default Avatar;
