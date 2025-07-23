import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useNavigation} from '@react-navigation/native';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import appColors from '../../components/appColors';
import PhoneInputField from '../../components/phoneInputField';
import SocialButton from '../../components/socialButton';

const OnboardingScreen = () => {
  const navigation = useNavigation();
  return (
    <KeyboardAvoidingView style={styles.main}>
      <ScrollView style={{flex: 1}}>
        <Image source={require('../../assets/images/coverimg.png')} />
        <View style={styles.titlecon}>
          <Text style={styles.titletxt}>
            Grocerr the ultimate grocery partner
          </Text>
        </View>
        {/* <Text style={styles.inputheadertxt}>Mobile Number</Text> */}
        <View style={styles.inputcon}>
          <PhoneInputField
            placeholder={'Enter Your Number'}
            inputText={styles.inputStyle}
            height={hp('8.6%')}
            width={wp('55%')}
            flagstyle={{alignSelf: 'center'}}
            placeholderTextColor={appColors.txtgreydark}
          />
        </View>
        <Text style={styles.inputsubtxt}>Or connect with social media</Text>
        <View style={{marginHorizontal: wp('7%'), marginTop: hp('6%')}}>
          <SocialButton
            backgroundcolor={appColors.lightblue}
            text={'Continue with Google'}
            textcolor={appColors.txtwhite}
            icon={'google'}
            iconclr={appColors.txtwhite}
            onpress={null}
          />
        </View>
        <View style={{marginHorizontal: wp('7%'), marginTop: hp('2%')}}>
          <SocialButton
            backgroundcolor={appColors.darkblue}
            text={'Continue with Facebook'}
            textcolor={appColors.txtwhite}
            icon={'facebook-official'}
            iconclr={appColors.txtwhite}
            onpress={() => {}}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: 'flex-start',
    backgroundColor: appColors.txtwhite,
  },
  titlecon: {
    width: wp('60%'),
    marginLeft: wp('4%'),
    marginVertical: hp('2%'),
  },
  titletxt: {
    color: appColors.txtblack,
    fontSize: hp('3%'),
    fontFamily: 'GilroySemiBold',
  },
  inputcon: {
    marginLeft: wp('4%'),
  },
  inputStyle: {
    color: appColors.txtblack,
    alignItems: 'center',
    alignSelf: 'center',
    textAlignVertical: 'bottom',
    fontFamily: 'GilroyMedium',
    fontSize: hp('1.8%'),
    width: wp('90%'),
    borderBottomWidth: 0.4,
    borderBottomColor: appColors.greylight,
  },
  inputheadertxt: {
    color: appColors.txtgreydark,
    // borderWidth: 2,
    fontSize: hp('1.6%'),
    width: wp('28%'),
    marginLeft: wp('7%'),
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
    marginRight: wp('10%'),
  },
  buttontext: {
    fontSize: 30,
    color: appColors.txtwhite,
    fontWeight: 'Bold',
  },
  inputsubtxt: {
    color: appColors.txtgreydark,
    fontSize: hp('1.6%'),
    alignSelf: 'center',
    top: hp('4%'),
    marginRight: wp('6%'),
  },
});
