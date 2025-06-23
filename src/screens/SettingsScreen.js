import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Switch,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }) => {

const handlePolicy = () => {
  Linking.openURL('https://bitcoinpro.click/forestarrow-policy');
  isSoundOn && playClickSound()
};

const handleTerms = () => {
  Linking.openURL('https://bitcoinpro.click/forestarrow-terms');
  isSoundOn && playClickSound()
};

  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
        <SafeAreaView style={styles.container}>
          <View style={styles.wrapperPolicy}>
            <TouchableOpacity style={styles.link} onPress={handlePolicy}>
              <Text style={styles.textLink}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.link} onPress={handleTerms}>
              <Text style={styles.textLink}>Terms and Conditions</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
        </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    // justifyContent: 'center',
  },
   wrapperPolicy: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 10,
    marginTop: 100,
  },
  textLink: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 900,
  },
  wrapperMusic: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 60,
    // gap: 10,
    // padding: 4,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

export default SettingsScreen;