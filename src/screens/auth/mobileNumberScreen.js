import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import appColors from '../../components/appColors';

const MobileNumberScreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.main}>
      <View style={styles.header}></View>
      <TouchableOpacity
        style={styles.buttoncontainer}
        onPress={() => {
          navigation.navigate('');
        }}>
        <Text style={styles.buttontext}>{'>'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MobileNumberScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: appColors.txtwhite,
  },
  buttoncontainer: {
    height: hp('7%'),
    width: wp('14%'),
    // borderWidth: 2,
    borderRadius: 30,
    backgroundColor: appColors.maincolor,
    alignSelf: 'flex-end',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: hp('70%'),
    right: wp('10%'),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,

    elevation: 7,
    // marginRight: wp('10%'),
  },
  buttontext: {
    fontSize: 30,
    color: appColors.txtwhite,
    fontWeight: 'Bold',
  },
});
