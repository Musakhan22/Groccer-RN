import React from 'react';
import TabsNavigator, {Tabs} from './TabsNavigator';
import {createStackNavigator} from '@react-navigation/stack';
import {DashboardScreen} from '../screens/index';
import AuthNavigator from './AuthNavigator';

export default function StackNavigator() {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator initialRouteName={''} screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="enterSaved" component={EnterSavedPasscodeScreen} /> */}
      <Stack.Screen name="Tabs" component={TabsNavigator} />
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
}
