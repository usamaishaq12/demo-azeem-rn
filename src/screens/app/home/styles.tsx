import {StyleSheet} from 'react-native';
import {AppColors} from '~utils';
import { moderateScaleVertical } from '~utils/responsiveSizes';

const styles = StyleSheet.create({
  mainViewContainer: {
    flex: 1,
    backgroundColor: AppColors.white,
    alignItems: 'center',
    paddingVertical: moderateScaleVertical(24),
  },
});
export default styles;
