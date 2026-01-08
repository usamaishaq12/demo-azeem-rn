import {StyleSheet} from 'react-native';
import { AppColors } from '~utils';
import { moderateScaleHorizontal,moderateScaleVertical } from '~utils/responsiveSizes';

const styles = StyleSheet.create({
  modalContainer: {
    alignSelf: 'center',
    bottom: moderateScaleVertical(8),
    position: 'absolute',
  },
  buttonContainer: {
    borderRadius: moderateScaleHorizontal(16),
    backgroundColor: AppColors.white,
    width: moderateScaleHorizontal(340),
    height: moderateScaleVertical(120),
    justifyContent: 'space-evenly',
  },
  button: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
  },

  cancelBtn: {
    marginTop: moderateScaleVertical(12),
    alignSelf: 'center',
    width: moderateScaleHorizontal(340),
    height: moderateScaleVertical(48),
    justifyContent: 'center',
    borderRadius: moderateScaleHorizontal(16),
    backgroundColor: 'white',
    alignItems: 'center',
  },
  btnText: {
    textAlign: 'center',
    fontSize: moderateScaleVertical(16),
    color: AppColors.black,
  },
  line: {
    width: '100%',
    alignSelf: 'center',
    backgroundColor: AppColors.black,
    height: 0.5,
  },
});
export default styles;
