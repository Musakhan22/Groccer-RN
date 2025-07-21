import React, { useState } from 'react';
import { View, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import CountryFlag from 'react-native-country-flag';
import { PhoneNumberUtil } from 'google-libphonenumber';

const phoneUtil = PhoneNumberUtil.getInstance();

const PhoneInputField = ({ placeholder,inputText,height,width,flagstyle,placeholderTextColor }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState(null);

  const handlePhoneNumberChange = (number) => {
    setPhoneNumber(number);

    try {
      // Parse the phone number to get the country
      const parsedNumber = phoneUtil.parse(number);
      const detectedCountry = phoneUtil.getRegionCodeForNumber(parsedNumber);
      setCountry(detectedCountry);
    } catch (error) {
      setCountry(null); // Reset if invalid phone number
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <View style={[styles.inputContainer,{height:height,width:width}]}>
        {country && (
          <CountryFlag isoCode={country.toLowerCase()} size={25} style={flagstyle} />
        )}
        <TextInput
          style={inputText}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={handlePhoneNumberChange}          
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderBottomWidth:0.2,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});

export default PhoneInputField;
