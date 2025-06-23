import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HamsterContext } from '../context/HamsterContext';

const WelcomeScreen = ({ navigation }) => {
    const { hamster } = useContext(HamsterContext);
    console.log('hamster', hamster.name)

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Text style={styles.title}>Welcome!</Text>
          <Text style={styles.text}>
            This app helps you care for your pet hamster 
            in a fun and interactive way! Track feeding, 
            cleaning, and health routines, play with your 
            hamster, and customize its look. Learn everything 
            your hamster needs to stay happy, 
          </Text>
        </View>
          <TouchableOpacity style={styles.nextButton} onPress={() =>  {
            if (hamster.name === '') {
              navigation.navigate('AddUser');
            } else {
              navigation.navigate('Home');
            }
          }
        }>
            <Image source={require('../../assets/welcome/start.png')} />
          </TouchableOpacity>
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
    marginTop: 60,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20,
  },
  wrapper: {
    marginTop: 40,
  },
  title: {
    fontSize: 40,
    color: '#fff',
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: 60,
  },
  text: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 600,
    textAlign: 'center',
    lineHeight: 32,
    marginHorizontal: 10,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 40,
  },
});

export default WelcomeScreen;