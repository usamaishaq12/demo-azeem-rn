import { Platform, StyleSheet } from "react-native";
import { AppColors } from "~utils";
import { moderateScaleHorizontal, moderateScaleVertical } from "~utils/responsiveSizes";

const styles = StyleSheet.create({
  mainContainer: {
    marginVertical: moderateScaleVertical(12),
  },
  textFieldContainer: {
    width: moderateScaleHorizontal(360),
    alignSelf: "center",
    backgroundColor: AppColors.snowWhite,
    borderRadius: moderateScaleHorizontal(12),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: moderateScaleHorizontal(20),
    marginBottom: moderateScaleVertical(0.5),
  },
  textFieldInnerContainer: {
    width: moderateScaleHorizontal(320),
    alignSelf: "flex-end",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  textInput: {
    width: moderateScaleHorizontal(320),
    height: Platform.OS === "ios" ? moderateScaleVertical(48) : moderateScaleVertical(52),
    color: AppColors.white,
  },
  error: {
    color: AppColors.red,
  },
});
export default styles;
