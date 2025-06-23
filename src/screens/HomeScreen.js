import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HamsterContext } from '../context/HamsterContext';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { hamster } = useContext(HamsterContext);
  
  return (
      <ImageBackground
        source={require('../../assets/background.png')}
        style={styles.backgroundImg}
      >
    <ScrollView style={{flex: 1, }}>
      <SafeAreaView style={styles.container}>
          <Image style={styles.logo} source={require('../../assets/home/logo.png')} />
        <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Feeding');
          }
        }>
          <Image source={require('../../assets/home/feeding.png')} />
        </TouchableOpacity>
         <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Hygiene');
          }
        }>
          <Image source={require('../../assets/home/hygiene.png')} />
        </TouchableOpacity>
          <TouchableOpacity style={styles.buttonMenu} onPress={() =>  {
          navigation.navigate('Training');
          }
        }>
          <Image source={require('../../assets/home/play.png')} />
        </TouchableOpacity>
           <TouchableOpacity style={[styles.buttonMenu, {paddingBottom: height < 700 ? 80 : 0,}]} onPress={() =>  {
          navigation.navigate('Health');
          }
        }>
          <Image source={require('../../assets/home/health.png')} />
        </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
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
  },
  play: {
    marginTop: 'auto',
    marginBottom: 120,
  },
});

export default HomeScreen;