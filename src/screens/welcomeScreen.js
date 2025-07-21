import {
  ActivityIndicator,
  Animated,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {useNavigation} from '@react-navigation/native';

import appColors from '../components/appColors';
import Custombutton from '../components/customButton';
import MainIcon from '../assets/images/logo.svg';
import Video from 'react-native-video';

const WelcomeScreen = () => {
  const navigation = useNavigation();
  const [isBuffering, setIsBuffering] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  return (
    // <ImageBackground
    //   style={{flex: 1, justifyContent: 'center'}}
    //   source={require('../assets/images/background.png')}>
    //   <View style={styles.centercon}>
    //     <MainIcon />
    //     <Text style={styles.headertext}>Welcome</Text>
    //     <Text style={styles.headertext}>To Our Store</Text>
    //     <Text style={styles.bottomtext}>
    //       Get your groceries in as fast as one hour
    //     </Text>
    //     <View style={{marginTop: hp('10%')}} />
    //     <Custombutton
    //       color={appColors.maincolor}
    //       text={'Get Started'}
    //       textclr={appColors.txtwhite}
    //       onpress={() => {
    //         navigation.navigate('mobilenumber');
    //       }}
    //     />
    //   </View>
    // </ImageBackground>
    <View style={styles.main}>
      <Video
        source={require('../assets/video/onboard-img.mp4')}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        repeat={true}
        muted
        // controls={true}
        paused={false}
        playWhenInactive={true}
        playInBackground={false}
        ignoreSilentSwitch="obey"
        // onBuffer={({isBuffering}) => setIsBuffering(isBuffering)}
      />
      {/* {isBuffering && <ActivityIndicator size={'large'} color={'black'} />} */}
      <View style={styles.centercon}>
        <MainIcon />
        <Text style={styles.headertext}>Welcome</Text>
        <Text style={styles.headertext}>To Our Store</Text>
        <Text style={styles.bottomtext}>
          Get your groceries in as fast as one hour
        </Text>
        <View style={{marginTop: hp('10%')}} />
        <Custombutton
          color={appColors.maincolor}
          text={'Get Started'}
          textclr={appColors.txtwhite}
          onpress={() => {
            navigation.navigate('connect');
          }}
        />
      </View>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  centercon: {
    top: hp('20%'),
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  headertext: {
    color: appColors.txtwhite,
    fontSize: hp('5%'),
    fontFamily: 'GilroySemiBold',
  },
  bottomtext: {
    color: appColors.txtgrey,
    fontSize: hp('2%'),
    fontFamily: 'GilroyMedium',
  },
});
