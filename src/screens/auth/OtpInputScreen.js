import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import BackButtonComponent from '../../components/backButtonComponent';
import appColors from '../../components/appColors';
import {useNavigation} from '@react-navigation/native';

const OtpInputScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigation = useNavigation();

  const handlePhoneNumberChange = number => {
    setPhoneNumber(number);
    if (phoneNumber.length === 10) {
      Keyboard.dismiss();
    }
  };
  return (
    <View style={styles.main}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}
        keyboardVerticalOffset={20}>
        <View style={styles.header}>
          <BackButtonComponent />
        </View>
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <View style={styles.titlecon}>
            <Text style={styles.titletxt}>Enter your 4-digit code</Text>
          </View>
          <View style={styles.middleCon}>
            <Text style={styles.resendText}>Resend Code</Text>
            <TouchableOpacity
              style={styles.buttoncontainer}
              onPress={() => {
                navigation.navigate('locationScreen');
              }}>
              <Text style={styles.buttontext}>{'>'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.inputext}>Code</Text>
          <View style={[styles.inputContainer]}>
            <TextInput
              style={styles.inputStyle}
              placeholder={'- - - -'}
              placeholderTextColor={appColors.txtgreydark}
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={value => handlePhoneNumberChange(value)}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default OtpInputScreen;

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
  titlecon: {
    // width: wp('60%'),
    marginLeft: wp('8%'),
    marginVertical: hp('2%'),
  },
  titletxt: {
    color: appColors.txtblack,
    fontSize: hp('3%'),
    fontFamily: 'GilroySemiBold',
  },
  middleCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
    top: hp('40%'),
    marginHorizontal: wp('1%'),
  },
  inputext: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroySemiBold',
    marginLeft: wp('8%'),
    marginTop: hp('4%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: hp('8.6%'),
    width: wp('90%'),
    // borderWidth: 1,
  },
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
  inputtitle: {
    color: appColors.txtgrey,
    fontSize: hp('1%'),
    fontFamily: 'GilroySemiBold',
    marginLeft: wp('5%'),
  },
  resendText: {
    color: appColors.maincolor,
    fontSize: hp('2.4%'),
    fontFamily: 'GilroyMedium',
    marginLeft: wp('8%'),
  },
});
