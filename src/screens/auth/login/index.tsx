import React, { useRef } from "react";
import { Image, TextInput, View } from "react-native";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { setIsLoggedIn } from "~redux/slices/user";
import { Icons } from "~assets";
import {
  Button,
  LargeText,
  ScreenWrapper,
  SmallText,
  Spacer,
} from "~components";
import LoginFormValidation from "./valdiation"; // Correct the import path as needed
import styles from "./styles";
import { AppColors, CommonStyles } from "~utils";
import { yupResolver } from "@hookform/resolvers/yup";
import { InputField } from "~components/input";
import { moderateScaleVertical } from "~utils/responsiveSizes";
// import { RootNavigationProps, ScreenNames } from "~routes/routes";

// Define the form data types for type safety
interface FormData {
  email: string;
  password: string;
}
//For using navigation and route props
// type Props = RootNavigationProps<ScreenNames.LOGIN>;

export default function Login() {
  //Hooks
  const dispatch = useDispatch();
  const passwordRef = useRef<TextInput | null>(null); // Ref to handle focusing on the password field after the email field is submitted

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
  } = useForm<FormData>({
    mode: "all",
    resolver: yupResolver(LoginFormValidation), // Replace with your validation schema
  });

  //Functions// Function to handle login logic (currently sets the user as logged in)
  const loginHandler = async () => {
    dispatch(setIsLoggedIn(true)); // Dispatch action to set login state in Redux store
  };

  return (
    <ScreenWrapper
      statusBarColor={AppColors.white}
      barStyle="dark-content"
      scrollEnabled
    >
      <View style={styles.mainViewContainer}>
        {/* Logo */}
        <Image source={Icons.logo} style={styles.logo} resizeMode="contain" />

        <View style={styles.inputContainer}>
          {/* Heading text */}
          <LargeText textAlign="center" size={20}>
            Sign in to your Account
          </LargeText>
          {/* Spacer for vertical spacing */}
          <Spacer vertical={moderateScaleVertical(16)} />
          {/* Email input fields */}
          <InputField
            control={control}
            name="email"
            keyboardType="email-address"
            onSubmit={() => passwordRef?.current?.focus()}
            keytype="next"
            label="Email"
            placeholder="Enter email"
            error={errors.email}
          />
          <InputField
            ref={passwordRef}
            label="Password"
            control={control}
            name="password"
            secureTextEntry
            placeholder="Enter Password"
            error={errors.password}
            keytype="done"
            onSubmit={() => passwordRef?.current?.blur()}
          />
          {/* Forgot password link */}
          <SmallText color={AppColors.black} size={13} textAlign="right">
            Forgot Password?
          </SmallText>
        </View>
        <Spacer vertical={moderateScaleVertical(16)} />

        {/* Login button */}
        <Button
          disabled={!isValid}
          withShadow
          onPress={handleSubmit(loginHandler)}
        >
          Login
        </Button>
        {/* Footer text with Boilerplate information */}
        <SmallText
          color={AppColors.snowWhite}
          size={13}
          textAlign="center"
          textStyles={CommonStyles.marginTop_3}
        >
          {`( Boilerplate ) developed by Develo it Solutions\n on 08/10/2024`}
        </SmallText>
      </View>
    </ScreenWrapper>
  );
}
