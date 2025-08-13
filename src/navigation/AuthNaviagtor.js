import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  LocationInputScreen,
  LoginScreen,
  MobileNumberScreen,
  OnboardingScreen,
  OtpInputScreen,
  RegisterScreen,
  WelcomeScreen,
} from '../screens/index';

export default function AuthNavigator({startScreen}) {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator
      initialRouteName={startScreen ?? 'welcome'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="welcome" component={WelcomeScreen} />
      <Stack.Screen name="connect" component={OnboardingScreen} />
      <Stack.Screen name="mobilenumber" component={MobileNumberScreen} />
      <Stack.Screen name="otpscreen" component={OtpInputScreen} />
      <Stack.Screen name="locationScreen" component={LocationInputScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
