import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import appColors from '../../components/appColors';
import BackButtonComponent from '../../components/backButtonComponent';
import CarrotIcon from '../../assets/svg/icons/carrot.svg';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation();
  return (
    <View style={styles.main}>
      <View style={styles.imgcon}>
        <CarrotIcon />
      </View>
      <View style={styles.body}>
        <Text style={styles.titletxt}>Loging</Text>
        <Text style={styles.subtitletext}>Enter your emails and password</Text>
        <Text style={styles.inputtitle}>Email</Text>
        <View style={[styles.inputContainer]}>
          <TextInput
            style={styles.inputStyle}
            placeholder={'Enter Your Email'}
            placeholderTextColor={appColors.txtgreydark}
            value={email}
            onChangeText={value => setEmail(value)}
          />
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;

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
    marginTop: hp('15%'),
  },
  body: {
    marginHorizontal: wp('2%'),
  },
  subtitletext: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroyMedium',
    marginTop: hp('1%'),
  },
  inputtitle: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    marginTop: hp('5%'),
    fontFamily: 'GilroySemiBold',
  },
  inputStyle: {
    inputStyle: {
      color: appColors.txtblack,
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
      textAlignVertical: 'bottom',
      fontFamily: 'GilroyMedium',
      fontSize: hp('1.8%'),
      width: wp('90%'),
      borderBottomWidth: 0.4,
      borderBottomColor: appColors.greylight,
    },
  },
});
