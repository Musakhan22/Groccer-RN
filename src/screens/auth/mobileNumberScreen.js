import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import USFLAG from '../../assets/svg/icons/USFlagIcon.svg';
import appColors from '../../components/appColors';
import BackButtonComponent from '../../components/backButtonComponent';
import {CountryCodes} from '../../config/DummyData';

const MobileNumberScreen = () => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [Flag, setFlag] = useState(null);
  const inputref = useRef(null);

  function extractCallingCode(fullNumber) {
    // Sort codes by length to match longest first (e.g., '+1', '+44', '+420')
    const sortedCodes = CountryCodes.map(c => c.callingCode).sort(
      (a, b) => b.length - a.length,
    );
    for (let code of sortedCodes) {
      if (fullNumber.startsWith(code)) {
        return code;
      }
    }

    return null;
  }
  const handlePhoneNumberChange = number => {
    setPhoneNumber(number);
    const code = extractCallingCode(number);
    console.log('COde', code);

    setCode(code);
    if (!code) {
      console.log('ENTER complete number');
    } else {
      const flag = selectNumberIcon(code);
      console.log('Flag', flag);
      setFlag(flag);
    }
  };
  function selectNumberIcon(code) {
    switch (code) {
      case '+1':
        return USFLAG;
      case '+44':
        return USFLAG;
      case '+49':
        return USFLAG;
      case '+92':
        return USFLAG;
      default:
        return null;
    }
  }

  return (
    <View style={styles.main}>
      <View style={styles.header}>
        <BackButtonComponent />
      </View>

      <TouchableOpacity
        style={styles.buttoncontainer}
        onPress={() => {
          navigation.navigate('otpscreen');
        }}>
        <Text style={styles.buttontext}>{'>'}</Text>
      </TouchableOpacity>
      <View style={styles.titlecon}>
        <Text style={styles.titletxt}>Enter your mobile number</Text>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
        <Text style={styles.inputext}>Mobile Number</Text>
        <View style={[styles.inputContainer]}>
          {/* <Flag /> */}
          <TextInput
            style={styles.inputStyle}
            ref={inputref}
            placeholder={'Enter Your Number'}
            placeholderTextColor={appColors.txtgreydark}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={value => handlePhoneNumberChange(value)}
            autoFocus={true}
          />
        </View>
      </KeyboardAvoidingView>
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
    top: hp('60%'),
    right: wp('4%'),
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
  inputContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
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
  inputext: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroySemiBold',
    marginLeft: wp('13%'),
    marginTop: hp('4%'),
  },
});
