import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {
  MobileNumberScreen,
  OnboardingScreen,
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
    </Stack.Navigator>
  );
}
