import { StyleSheet } from 'react-native';
import { AppColors } from '~utils';
import { moderateScaleVertical,moderateScaleHorizontal } from '~utils/responsiveSizes';
const styles = StyleSheet.create({
    container: {
        backgroundColor: AppColors.white,
        width: moderateScaleHorizontal(200),
        paddingVertical: moderateScaleVertical(24),
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: moderateScaleHorizontal(24),
        flexDirection: 'row',
    },
    text: {
        color: AppColors.black,
        fontSize: moderateScaleHorizontal(12.8),
        marginLeft: moderateScaleHorizontal(8),
        fontWeight: 'bold'
    }
  
});
export default styles;
