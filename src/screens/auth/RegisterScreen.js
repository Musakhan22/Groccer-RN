import {Alert, Keyboard, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import appColors from '../../components/appColors';
import Custombutton from '../../components/customButton';
import CarrotIcon from '../../assets/svg/icons/carrot.svg';
import {RegisterUser} from '../../config/Functions';
import {Icon} from 'react-native-vector-icons/Ionicons';

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUserName] = useState('');

  return (
    <View style={styles.main}>
      <View style={styles.imgcon}>
        <CarrotIcon />
      </View>
      <View style={styles.body}>
        <Text style={styles.titletxt}>Register</Text>
        <Text style={styles.subtitletext}>
          Enter your credentials to continue
        </Text>
        <Text style={styles.inputtitle}>UserName</Text>
        <View style={[styles.inputContainer]}>
          <TextInput
            style={styles.inputStyle}
            placeholder={'Enter Your UserName'}
            placeholderTextColor={appColors.txtgreydark}
            value={username}
            onChangeText={value => setUserName(value)}
          />
        </View>
        <Text style={styles.inputtitle}>Email</Text>
        <View style={[styles.inputContainer]}>
          <TextInput
            style={styles.inputStyle}
            placeholder={'Enter Your Email'}
            placeholderTextColor={appColors.txtgreydark}
            value={email}
            onChangeText={value => setEmail(value)}
          />
          {email.trim().includes('@') ? <Icon name="add" /> : ''}
        </View>
        <Text style={styles.inputtitle}>Password</Text>
        <View style={[styles.inputContainer]}>
          <TextInput
            style={styles.inputStyle}
            placeholder={'Enter Your Password'}
            placeholderTextColor={appColors.txtgreydark}
            value={password}
            secureTextEntry={true}
            onChangeText={value => setPassword(value)}
          />
        </View>
      </View>
      <View style={styles.middlecon}>
        <Text style={styles.middletext}>
          By continuing you agree to our{' '}
          <Text style={[styles.middlecon, {color: appColors.maincolor}]}>
            Terms of Service
          </Text>
          and
          <Text style={[styles.middlecon, {color: appColors.maincolor}]}>
            Privacy Policy.
          </Text>
        </Text>
      </View>
      <View style={{alignItems: 'center', marginTop: hp('4%')}}>
        <Custombutton
          text={'Sign Up'}
          color={appColors.maincolor}
          textclr={appColors.txtwhite}
          onpress={() => {
            if (email.length == 0 || password.length == 0) {
              Keyboard.dismiss();
              Alert.alert('Error', 'Fields Cannot Be Empty');
            } else {
              Keyboard.dismiss();
              RegisterUser(email, password).then(res => {
                console.log('REGISTER:', res);
              });
            }
          }}
        />
      </View>
      <View style={{alignItems: 'center', marginTop: hp('1.5%')}}>
        <Text style={styles.middletext}>
          Already Have An Account?{' '}
          <Text style={[styles.middlecon, {color: appColors.maincolor}]}>
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default RegisterScreen;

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
  middlecon: {
    alignSelf: 'flex-start',
  },
  middletext: {
    color: appColors.txtblack,
    fontSize: hp('1.5%'),
    fontFamily: 'GilroyMedium',
    marginTop: hp('1%'),
  },
});
