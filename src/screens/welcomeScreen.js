import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import appColors from '../components/appColors';
import Custombutton from '../components/customButton';
import MainIcon from '../assets/images/logo.svg';

const WelcomeScreen = () => {
  const navigation = useNavigation();
  return (
    <ImageBackground
      style={{flex: 1, justifyContent: 'center'}}
      source={require('../assets/images/background.png')}>
      <View style={styles.centercon}>
        <MainIcon />
        <Text style={styles.headertext}>Welcome</Text>
        <Text style={styles.headertext}>To Our Store</Text>
        <Text style={styles.bottomtext}>
          Get your groceries in as fast as one hour
        </Text>
        <View style={{marginTop: hp('10%')}} />
        <Custombutton
          color={appColors.maincolor}
          text={'Get Started'}
          textclr={appColors.txtwhite}
          onpress={() => {
            navigation.navigate('mobilenumber');
          }}
        />
      </View>
    </ImageBackground>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  main: {
    // flex: 1,
  },
  centercon: {
    alignItems: 'center',
    justifyContent: 'center',
    top: hp('20%'),
  },
  headertext: {
    color: appColors.txtwhite,
    fontSize: hp('5%'),
    fontFamily: 'GilroySemiBold',
  },
  bottomtext: {
    color: appColors.txtgrey,
    fontSize: hp('2%'),
    fontFamily: 'GilroyMedium',
  },
});
