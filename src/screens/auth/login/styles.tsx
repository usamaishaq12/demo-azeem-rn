import { StyleSheet } from "react-native";
import { AppColors } from "~utils";
import { moderateScaleHorizontal, moderateScaleVertical } from "~utils/responsiveSizes";

const styles = StyleSheet.create({
  mainViewContainer: {
    flex: 1,
    backgroundColor: AppColors.white,
    alignItems: "center",
    paddingTop: moderateScaleVertical(32),
  },
  title: {
    color: AppColors.black,
    fontWeight: "bold",
    fontSize: moderateScaleHorizontal(16),
    marginBottom: moderateScaleVertical(16),
  },
  inputContainer: {
    marginVertical: moderateScaleVertical(16),
    backgroundColor: AppColors.white,
    paddingVertical: moderateScaleVertical(16),
    paddingHorizontal: moderateScaleHorizontal(8),
    borderRadius: moderateScaleHorizontal(12),
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  logo: {
    marginBottom: moderateScaleVertical(32),
  },
});
export default styles;
