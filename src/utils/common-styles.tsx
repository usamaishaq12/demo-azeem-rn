import { StyleSheet } from 'react-native';
import { moderateScaleHorizontal,moderateScaleVertical } from './responsiveSizes';

const CommonStyles = StyleSheet.create({
    marginLeft_1: {
        marginLeft: moderateScaleHorizontal(4)
    },
    marginLeft_2: {
        marginLeft: moderateScaleHorizontal(8)
    },
    marginLeft_3: {
        marginLeft: moderateScaleHorizontal(12)
    },
    marginLeft_4: {
        marginLeft: moderateScaleHorizontal(16)
    },
    marginLeft_5: {
        marginLeft: moderateScaleHorizontal(20)
    },
    marginRight_1: {
        marginRight: moderateScaleHorizontal(4)
    },
    marginRight_2: {
        marginRight: moderateScaleHorizontal(8)
    },
    marginRight_3: {
        marginRight: moderateScaleHorizontal(12)
    },
    marginRight_4: {
        marginRight: moderateScaleHorizontal(16)
    },
    marginRight_5: {
        marginRight: moderateScaleHorizontal(20)
    },
    marginTop_1: {
        marginTop: moderateScaleVertical(8)
    },
    marginTop_2: {
        marginTop: moderateScaleVertical(16)
    },
    marginTop_3: {
        marginTop: moderateScaleVertical(24)
    },
    marginTop_4: {
        marginTop: moderateScaleVertical(32)
    },
    marginTop_5: {
        marginTop: moderateScaleVertical(40)
    },
    marginBottom_1: {
        marginBottom: moderateScaleVertical(8)
    },
    marginBottom_2: {
        marginBottom: moderateScaleVertical(16)
    },
    marginBottom_3: {
        marginBottom: moderateScaleVertical(24)
    },
    marginBottom_4: {
        marginBottom: moderateScaleVertical(32)
    },
    marginBottom_5: {
        marginBottom: moderateScaleVertical(40)
    },
    paddingLeft_1: {
        paddingLeft: moderateScaleHorizontal(4)
    },
    paddingLeft_2: {
        paddingLeft: moderateScaleHorizontal(8)
    },
    paddingLeft_3: {
        paddingLeft: moderateScaleHorizontal(12)
    },
    paddingLeft_4: {
        paddingLeft: moderateScaleHorizontal(16)
    },
    paddingLeft_5: {
        paddingLeft: moderateScaleHorizontal(20)
    },
    paddingRight_1: {
        paddingRight: moderateScaleHorizontal(4)
    },
    paddingRight_2: {
        paddingRight: moderateScaleHorizontal(8)
    },
    paddingRight_3: {
        paddingRight: moderateScaleHorizontal(12)
    },
    paddingRight_4: {
        paddingRight: moderateScaleHorizontal(16)
    },
    paddingRight_5: {
        paddingRight: moderateScaleHorizontal(20)
    },
    paddingTop_1: {
        paddingTop: moderateScaleVertical(8)
    },
    paddingTop_2: {
        paddingTop: moderateScaleVertical(16)
    },
    paddingTop_3: {
        paddingTop: moderateScaleVertical(24)
    },
    paddingTop_4: {
        paddingTop: moderateScaleVertical(32)
    },
    paddingTop_5: {
        paddingTop: moderateScaleVertical(40)
    },
    paddingBottom_1: {
        paddingBottom: moderateScaleVertical(8)
    },
    paddingBottom_2: {
        paddingBottom: moderateScaleVertical(16)
    },
    paddingBottom_3: {
        paddingBottom: moderateScaleVertical(24)
    },
    paddingBottom_4: {
        paddingBottom: moderateScaleVertical(32)
    },
    paddingBottom_5: {
        paddingBottom: moderateScaleVertical(40)
    },
    row: {
        flexDirection: 'row'
    },
    rowAlignItemCenter: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    rowJustifySpaceBtw: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});
export default CommonStyles;