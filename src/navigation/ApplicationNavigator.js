import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';

import {NavigationContainer} from '@react-navigation/native';
import SplashNavigator from './SplashNavigator';
import AuthNavigator from './AuthNaviagtor';

const ApplicationNavigator = () => {
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setShowSplash(false);
    }, 2000);
  }, []);

  return (
    <NavigationContainer>
      {showSplash ? <SplashNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default ApplicationNavigator;

const styles = StyleSheet.create({});
