import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import appColors from '../../components/appColors';
import LocationSvg from '../../assets/svg/icons/illustration.svg';
import BackButtonComponent from '../../components/backButtonComponent';

const LocationInputScreen = () => {
  return (
    <View style={styles.main}>
      <View style={styles.header}>
        <BackButtonComponent />
      </View>
      <View style={styles.imgcon}>
        <LocationSvg />
        <Text style={styles.titletxt}>Enter your mobile number</Text>
        <Text style={styles.subtitletext}>
          Switch on your location to stay in tune with what’s happening in your
          area
        </Text>
      </View>
    </View>
  );
};

export default LocationInputScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: appColors.txtwhite,
  },
  imgcon: {
    alignItems: 'center',
    marginTop: hp('2%'),
  },
  titletxt: {
    color: appColors.txtblack,
    fontSize: hp('3%'),
    fontFamily: 'GilroySemiBold',
    marginTop: hp('4%'),
  },
  subtitletext: {
    color: appColors.txtgrey,
    fontSize: hp('2%'),
    fontFamily: 'GilroySemiBold',
    marginTop: hp('5%'),

    // marginLeft: wp('5%'),
  },
});
