import {View, Text} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Shop" />
      <Tab.Screen name="Explore" />
      <Tab.Screen name="Cart" />
      <Tab.Screen name="Favourite" />
      <Tab.Screen name="Account" />
    </Tab.Navigator>
  );
}
