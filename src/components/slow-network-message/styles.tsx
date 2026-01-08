import { Platform, StyleSheet } from "react-native";
import { AppColors } from "~utils";
import { moderateScaleHorizontal, moderateScaleVertical } from "~utils/responsiveSizes";
const styles = StyleSheet.create({
  waitingMessage: {
    position: "absolute",
    top: 0,
    backgroundColor: AppColors.warning,
    zIndex: 1,
    width: "100%",
    paddingHorizontal: moderateScaleHorizontal(12),
    paddingVertical: moderateScaleVertical(16),
    paddingTop: Platform.OS === "android" ? moderateScaleVertical(16) : moderateScaleVertical(56),
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    width: "86%",
    marginLeft: moderateScaleHorizontal(16),
  },
});
export default styles;
