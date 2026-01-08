import { StyleSheet, ViewStyle } from 'react-native';
import { AppColors } from '~utils';
import { moderateScaleHorizontal, moderateScaleVertical, screenHeight, screenWidth } from '~utils/responsiveSizes';

interface AvatarStyles {
  container: ViewStyle;
  primaryContainer: ViewStyle;
  secondaryContainer: ViewStyle;
  editButton: ViewStyle;
}

const styles = StyleSheet.create<AvatarStyles>({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: screenWidth(100),
    borderColor: AppColors.white,
    backgroundColor: AppColors.snowWhite,
  },
  primaryContainer: {
    borderWidth: 0,
  },
  secondaryContainer: {
    borderWidth: moderateScaleHorizontal(4),
    borderColor: AppColors.primary,
  },
  editButton: {
    position: 'absolute',
  },
});

export default styles;
