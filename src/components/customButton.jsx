import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Custombutton = ({text, onpress, color, textclr, loading, loader}) => {
  return (
    <TouchableOpacity
      onPress={onpress}
      disabled={loading}
      style={[styles.buttoncontainer, {backgroundColor: color}]}>
      {loading === true ? (
        loader
      ) : (
        <Text style={[styles.buttontext, {color: textclr}]}>{text}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Custombutton;

const styles = StyleSheet.create({
  buttoncontainer: {
    height: hp('6.5%'),
    width: wp('85%'),
    // backgroundColor: appColors.Btnblack,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttontext: {
    fontSize: hp('2.2%'),
    fontFamily: 'GilroySemiBold',
  },
});
