import { addEventListener } from "@react-native-community/netinfo";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "~components";
import SlowNetWorkMessage from "~components/slow-network-message";
import { setIsInternetReachable } from "~redux/slices/config";
import { selectIsLoggedIn } from "~redux/slices/user";
import { HomeScreen } from "~screens/app";
import { LoginScreen } from "~screens/auth";
import { ScreenNames } from "./routes";
const Stack = createNativeStackNavigator();

export default function Routes() {
  const dispatch = useDispatch();
  const isLogin = useSelector(selectIsLoggedIn);
  React.useEffect(() => {
    const unsubscribe = addEventListener((state) => {
      dispatch(setIsInternetReachable(state.isInternetReachable));
    });

    return () => {
      // Unsubscribe
      unsubscribe();
    };
  }, []);

  return (
    <NavigationContainer>
      <Loader />
      <SlowNetWorkMessage />
      {!isLogin ? (
        <Stack.Navigator
          initialRouteName={ScreenNames.LOGIN}
          screenOptions={{ header: () => false }}
        >
          <Stack.Screen name={ScreenNames.LOGIN} component={LoginScreen} />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator
          initialRouteName={ScreenNames.HOME}
          screenOptions={{ header: () => false }}
        >
          <Stack.Screen name={ScreenNames.HOME} component={HomeScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
