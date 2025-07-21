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
  iconclr
}) => {
  return (
    <TouchableOpacity
      onPress={onpress}
      style={[styles.buttoncontainer, {backgroundColor: backgroundcolor}]}>
      {/* <View style={styles.itemscontainer}> */}
        {/* <View style={styles.addcontainer}> */}
          <Icon name={icon} size={30} color={iconclr} style={{    marginLeft: wp('7%'),
}}  />
        <Text style={[styles.buttontext, {color: textcolor}]}>{text}</Text>
        {/* </View> */}
      {/* </View> */}
      {/* <Text style={[styles.footertxt, {color: footerclr}]}>{footertext}</Text> */}
    </TouchableOpacity>
  );
};

export default SocialButton;

const styles = StyleSheet.create({
  buttoncontainer: {
    height: hp('8.5%'),
    width: wp('85%'),
    flexDirection: 'row',
    borderRadius: 20,
    alignItems:"center",
    justifyContent:"space-between"
  },
  buttontext: {
    fontSize: hp('2.4%'),
    fontFamily: 'GilroyMedium',
    marginRight: wp('12%'),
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
