import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Keyboard,
  Alert,
  SafeAreaView,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import appColors from '../../components/appColors';
import BackButtonComponent from '../../components/backButtonComponent';
import CarrotIcon from '../../assets/svg/icons/carrot.svg';
import Custombutton from '../../components/customButton';
import {LoginUser} from '../../config/Functions';
import {ActivityIndicator} from 'react-native';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  return (
    <View style={styles.main}>
      <SafeAreaView>
        <View style={styles.imgcon}>
          <CarrotIcon />
        </View>
        <View style={styles.body}>
          <Text style={styles.titletxt}>Loging</Text>
          <Text style={styles.subtitletext}>
            Enter your emails and password
          </Text>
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
          <Text style={styles.middletext}>Forgot Password?</Text>
        </View>
        <View style={{alignItems: 'center', marginTop: hp('4%')}}>
          <Custombutton
            text={'Log In'}
            color={appColors.maincolor}
            textclr={appColors.txtwhite}
            loader={
              <ActivityIndicator size={'large'} color={appColors.txtwhite} />
            }
            loading={loading}
            onpress={() => {
              setLoading(true);
              if (email.length == 0 || password.length == 0) {
                setLoading(false);
                Alert.alert('Error', 'Fields Cannot Be Empty');
              } else {
                Keyboard.dismiss();
                LoginUser(email, password, loading).then(res => {
                  setLoading(false);
                });
              }
            }}
          />
        </View>
        <View style={{alignItems: 'center', marginTop: hp('1.5%')}}>
          <Text style={styles.middletext}>
            Don’t have an account?{' '}
            <Text style={[styles.middlecon, {color: appColors.maincolor}]}>
              Singup
            </Text>
          </Text>
        </View>
      </SafeAreaView>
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
    alignSelf: 'flex-end',
  },
  middletext: {
    color: appColors.txtblack,
    fontSize: hp('1.5%'),
    fontFamily: 'GilroyMedium',
    marginTop: hp('1%'),
    marginRight: wp('2%'),
  },
});
