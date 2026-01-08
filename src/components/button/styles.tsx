import { StyleSheet } from "react-native";
import { AppColors } from "~utils";
import { moderateScaleHorizontal, moderateScaleVertical } from "~utils/responsiveSizes";

const styles = StyleSheet.create({
  container: {
    borderRadius: moderateScaleHorizontal(40),
    paddingVertical: moderateScaleVertical(10.4),
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: moderateScaleHorizontal(80),
  },
  primaryContainer: {
    backgroundColor: AppColors.primary,
  },
  secondaryContainer: {
    backgroundColor: AppColors.primary,
  },
  disableContainer: {
    backgroundColor: AppColors.snowWhite,
  },
  shadow: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
});

export default styles;
