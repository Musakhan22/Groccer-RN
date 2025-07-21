import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Icon from 'react-native-vector-icons/FontAwesome';

const SocialButton = ({
  onpress,
  textcolor,
  backgroundcolor,
  text,
  icon,
  iconclr,
}) => {
  return (
    <TouchableOpacity
      onPress={onpress}
      style={[styles.buttoncontainer, {backgroundColor: backgroundcolor}]}>
      <Icon
        name={icon}
        size={30}
        color={iconclr}
        style={{marginLeft: wp('2%')}}
      />
      <Text style={[styles.buttontext, {color: textcolor}]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  buttoncontainer: {
    height: hp('8%'),
    width: wp('90%'),
    flexDirection: 'row',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  buttontext: {
    fontSize: hp('2.4%'),
    fontFamily: 'GilroyMedium',
  },
  itemscontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  //   addcontainer: {
  //     height: hp('3.4%'),
  //     width: wp('7%'),
  //     borderWidth: 3,
  //     borderColor: appColors.txtgrey,
  //     borderRadius: 30,
  //     marginLeft: wp('4%'),
  //     alignItems: 'center',
  //     justifyContent: 'center',
  //     top: hp('1.2%'),
  //     backgroundColor: appColors.maincolor,
  //   },
  //   footertxt: {
  //     marginLeft: wp('14%'),
  //   },
});
