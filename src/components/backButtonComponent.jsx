import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import appColors from './appColors';
import {useNavigation} from '@react-navigation/native';

const BackButtonComponent = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.buttoncontainer}
      onPress={() => {
        navigation.goBack();
      }}>
      <Text style={styles.buttontext}>{'<'}</Text>
    </TouchableOpacity>
  );
};

export default BackButtonComponent;

const styles = StyleSheet.create({
  buttoncontainer: {
    height: hp('7%'),
    width: wp('14%'),
    borderRadius: 30,
    backgroundColor: appColors.txtwhite,
    // borderColor: appColors.txtblack,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: wp('2%'),
    marginTop: hp('2%'),
  },
  buttontext: {
    fontSize: 30,
    color: appColors.txtblack,
    fontWeight: 'Bold',
  },
});
