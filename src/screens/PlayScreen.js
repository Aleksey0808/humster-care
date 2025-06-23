import React, { useState, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  Animated,
  Easing,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ModalFood from '../components/ModalFood';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

const PlayScreen = ({ navigation }) => {
  const { addCoins, coins } = useGame();
  const [isRunning, setIsRunning] = useState(false);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const hopAnim = useRef(new Animated.Value(0)).current;
  const [isModalVisible, setIsModalVisible] = useState(false);

  const spinWheel = () => {
  const randomEndDeg = Math.floor(Math.random() * 360 + 720);
  Animated.timing(rotateAnim, {
    toValue: randomEndDeg,
    duration: 5000,
    easing: Easing.out(Easing.exp),
    useNativeDriver: true,
  }).start(() => {
    rotateAnim.setValue(randomEndDeg % 360);
    setIsRunning(false);
    setIsModalVisible(true);
  });
};

const hopHamster = () => {
  Animated.loop(
    Animated.sequence([
      Animated.timing(hopAnim, {
        toValue: -30,
        duration: 150,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(hopAnim, {
        toValue: 0,
        duration: 150,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]),
    { iterations: Math.ceil(3000 / 400) } 
  ).start();
};
  const handleButtonPress = () => {
    if (!isRunning) {
      setIsRunning(true);
      spinWheel();
      hopHamster();
      addCoins(1)
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/welcome/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <View style={[styles.header, {marginBottom: height < 700 ? -20 : 40,}]}>
          <TouchableOpacity onPress={() => {navigation.goBack()}} 
            style={styles.backButton}>
            <Image source={require('../../assets/header/back.png')} style={styles.image} />
          </TouchableOpacity>
           <Image source={require('../../assets/header/treats.png')} />
        </View>
        <View style={styles.wheelContainer}>
          <Animated.Image
            source={require('../../assets/play/wheel.png')}
            style={[
              styles.wheel,
              {
                transform: [
                  {
                    rotate: rotateAnim.interpolate({
                      inputRange: [0, 360],
                      outputRange: ['0deg', '360deg'],
                    }),
                  },
                ],
              },
            ]}
          />
        <View style={styles.humsterContainer}>
          <Image source={require('../../assets/play/wheel2.png')} style={styles.wheel2} />
          <Animated.Image
            source={require('../../assets/play/humster.png')}
            style={[
              styles.humster,
              {
                transform: [{ translateY: hopAnim }],
              },
            ]}
          />
        </View>
        </View>
  
        <TouchableOpacity style={[styles.button, {marginTop: height < 700 ? 0 : 80,}]} onPress={handleButtonPress}>
          <Image source={require('../../assets/play/spin.png')} style={styles.buttonImage} />
        </TouchableOpacity>
          <ModalFood
            isVisible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
          />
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
  },
  header: {
    width: '100%',
    alignItems: 'center',
    // marginBottom: 40,
  },
  backButton: {
    position: 'absolute',
    left: 0,
  },
  wheelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  wheel: {
  },
  humsterContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  humster: {
  },
  button: {
    // marginTop: 80,
  },
  buttonImage: {
  },
  wheel2: {
    position: 'absolute'
  },
});

export default PlayScreen;