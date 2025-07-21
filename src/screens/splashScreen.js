import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import appColors from '../components/appColors';
import MainIcon from '../assets/images/logo.svg';

const SplashScreen = () => {
  return (
    <View style={styles.main}>
      <View style={styles.headercon}>
        <MainIcon />
        <Text style={styles.headertext}>Groccer</Text>
      </View>
      <View style={styles.bottomcon}>
        <Text style={styles.subtitletext}>Online Store</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: appColors.maincolor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headertext: {
    fontSize: hp('6%'),
    fontFamily: 'PoppinsBold',
    color: appColors.txtwhite,
    fontWeight: 'bold',
  },
  headercon: {
    flexDirection: 'row',
  },
  bottomcon: {
    width: wp('64%'),
    alignItems: 'center',
    paddingLeft: wp('10%'),
  },
  subtitletext: {
    fontSize: 14,
    fontFamily: 'Gilroy-Medium',
    color: appColors.txtwhite,
    letterSpacing: 7,
  },
});
