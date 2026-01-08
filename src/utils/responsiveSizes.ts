import { Dimensions, Platform, StatusBar } from 'react-native';
const { width, height } = Dimensions.get('window');

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

const scaleHorizontal = (size: number): number => (width / guidelineBaseWidth) * size;
const scaleVertical = (size: number): number => (height / guidelineBaseHeight) * size;
const moderateScaleHorizontal = (size: number, factor: number = 0.5): number => size + (scaleHorizontal(size) - size) * factor;
const moderateScaleVertical = (size: number, factor: number = 0.5): number => size + (scaleVertical(size) - size) * factor;
const textScale = (percent: number): number => {
  const screenHeight = Dimensions.get('window').height;
  //calculate absolute ratio for bigger screens 18.5:9 requiring smaller scaling
  const ratio = Dimensions.get('window').height / Dimensions.get('window').width;
  //Guideline sizes are based on standard ~5″ screen mobile device
  const deviceHeight = guidelineBaseWidth
    ? screenHeight * (ratio > 1.8 ? 0.126 : 0.15) //Set guideline depending on absolute ratio
    : Platform?.OS === 'android'
      ? screenHeight - (StatusBar.currentHeight || 0)
      : screenHeight;

  const heightPercent = (percent * deviceHeight) / 100;
  return Math.round(heightPercent);
};

const screenWidth = (number: any) => {
  let fullWidth = Dimensions.get("window").width;
  if (number >= 100) return fullWidth;
  else if (number <= 0) return 0;
  else return fullWidth * (number / 100);
};
const screenHeight = (number: any) => {
  let fullHeight = Dimensions.get("window").height;
  if (number >= 100) return fullHeight;
  else if (number <= 0) return 0;
  else return fullHeight * (number / 100);
};

export { scaleHorizontal, scaleVertical, textScale, moderateScaleVertical,moderateScaleHorizontal, screenWidth, screenHeight };




