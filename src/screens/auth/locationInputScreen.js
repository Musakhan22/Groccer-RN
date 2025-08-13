import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import appColors from '../../components/appColors';
import LocationSvg from '../../assets/svg/icons/illustration.svg';
import BackButtonComponent from '../../components/backButtonComponent';
import Custombutton from '../../components/customButton';
import {useNavigation} from '@react-navigation/native';

const LocationInputScreen = () => {
  const locationref = useRef(null);
  const [location, setLocation] = useState('');
  const navigation = useNavigation();
  return (
    <View style={styles.main}>
      <View style={styles.header}>
        <BackButtonComponent />
      </View>
      <View style={styles.imgcon}>
        <LocationSvg />
        <Text style={styles.titletxt}>Select Your Location</Text>
        <View style={{marginHorizontal: wp('8%')}}>
          <Text style={styles.subtitletext}>
            Switch on your location to stay in tune with what’s happening in
            your area
          </Text>
        </View>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
          <Text style={styles.inputext}>Your Zone</Text>
          <View style={[styles.inputContainer]}>
            <TextInput
              style={styles.inputStyle}
              ref={locationref}
              placeholder={'Enter Your Zone'}
              placeholderTextColor={appColors.txtgreydark}
              value={location}
              onChangeText={value => setLocation(value)}
            />
          </View>
          <Text style={[styles.inputextsecondary]}>Your Area</Text>
          <View style={[styles.inputContainer]}>
            <TextInput
              style={styles.inputStyle}
              ref={locationref}
              placeholder={'Enter Your Area'}
              placeholderTextColor={appColors.txtgreydark}
              value={location}
              onChangeText={value => setLocation(value)}
            />
          </View>
        </KeyboardAvoidingView>
        <View style={{marginTop: hp('2%')}} />
        <Custombutton
          color={appColors.maincolor}
          text={'Submit'}
          textclr={appColors.txtwhite}
          onpress={() => navigation.navigate('LoginScreen')}
        />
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
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroyMedium',
    marginTop: hp('2%'),
    textAlign: 'center',
  },
  inputext: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroySemiBold',
    marginLeft: wp('4%'),
    marginTop: hp('4%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    height: hp('8.6%'),
    width: wp('90%'),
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
  inputextsecondary: {
    color: appColors.txtgreydark,
    fontSize: hp('2%'),
    fontFamily: 'GilroySemiBold',
    marginLeft: wp('4%'),
    marginTop: hp('1%'),
  },
});
