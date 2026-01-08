import { NativeStackScreenProps } from "@react-navigation/native-stack";

export enum ScreenNames {
  LOGIN = "LoginScreen",
  HOME = "HomeScreen",
}
export type RootStackParamList = {
  [ScreenNames.LOGIN]: undefined;
  [ScreenNames.HOME]: undefined;
};
// For handling each screen props
export type RootNavigationProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;