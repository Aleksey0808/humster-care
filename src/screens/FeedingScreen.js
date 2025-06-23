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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import ModalInfo from '../components/ModalInfo';

const { width, height } = Dimensions.get('window');

const FeedingScreen = ({ navigation }) => {
  const { coins, food, addFood } = useGame();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleFeed = (meal) => {
    if (coins <= 0) {
      setIsModalVisible(true)
      return;
    }
 
    addFood(meal);
  };
  
  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={[styles.header, {marginBottom: height < 700 ? 0 : 40,}]}>
          <TouchableOpacity onPress={() => {navigation.goBack()}} 
            style={styles.backButton}>
            <Image source={require('../../assets/header/back.png')} style={styles.image} />
          </TouchableOpacity>
          <Text style={styles.textHeader}>Feeding</Text>
        </View>
        <View style={styles.board}>
          <Image style={styles.logo} source={require('../../assets/feeding/board.png')} />
          <View style={styles.checkWrapper}>
           <TouchableOpacity style={styles.check} onPress={() =>  {
              handleFeed('morning')
              }
            }>
              <Image 
                source={
                  food.morning
                    ? require('../../assets/feeding/checkOn.png')
                    : require('../../assets/feeding/checkOff.png')
                }
              />
              <Text style={styles.textCheck}>Morning</Text>
            </TouchableOpacity>
             <TouchableOpacity style={styles.check} onPress={() =>  {
              handleFeed('afternoon')
              }
            }>
              <Image 
                source={
                  food.afternoon
                    ? require('../../assets/feeding/checkOn.png')
                    : require('../../assets/feeding/checkOff.png')
                }
              />
              <Text style={styles.textCheck}>Afternoon</Text>
            </TouchableOpacity>
             <TouchableOpacity style={styles.check} onPress={() =>  {
              handleFeed('evening')
              }
            }>
              <Image 
                source={
                    food.evening
                      ? require('../../assets/feeding/checkOn.png')
                      : require('../../assets/feeding/checkOff.png')
                  }
              />
              <Text style={styles.textCheck}>Evening</Text>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={[styles.wheel, {marginBottom: height < 700 ? -20 : 60,}]} onPress={() =>  {
          navigation.navigate('Play');
          }
        }>
          <Image source={require('../../assets/feeding/wheel.png')} />
        </TouchableOpacity>
          <ModalInfo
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
  textHeader: {
    fontSize: 24,
    color: '#F08803',
    fontWeight: 900,
  },
  board: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 200,
    marginBottom: 60,
  },
  logo: {
     position: 'absolute',
  },
  checkWrapper: {
    position: 'absolute',
    top: 40,
    left: -120,
    gap: 6,
  },
  check: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textCheck: {
    fontSize: 24,
    color: '#7E2F00',
  },
  wheel: {
    marginTop: 'auto',
    // marginBottom: 60,
  },
});

export default FeedingScreen;