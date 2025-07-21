import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import AuthNavigator from './AuthNaviagtor';
import TabsNavigator from './TabsNavigator';
import {SplashScreen} from '../screens/index';

export default function SplashNavigator() {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName={'splash'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="splash" component={SplashScreen} />
      {/* <Stack.Screen name="stackNavigator" component={StackNavigator} /> */}
      <Stack.Screen name="authNavigator" component={AuthNavigator} />
      <Stack.Screen name="Tabs" component={TabsNavigator} />
    </Stack.Navigator>
  );
}
