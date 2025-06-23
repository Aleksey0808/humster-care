import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  FlatList,

  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';
import CustomCalendarModal from '../components/CustomCalendarModal';

const { width, height } = Dimensions.get('window');

const HygieneScreen = ({ navigation }) => {
  const { clean, addClean, cleanHistory } = useGame();
  const [isCalendarVisible, setIsCalendarVisible] = useState(false);

  const handleFeed = (type) => {
    addClean(type);
  };

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowDate = `${tomorrow.getFullYear()}.${String(tomorrow.getMonth() + 1).padStart(2, '0')}.${String(tomorrow.getDate()).padStart(2, '0')}`;
  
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
          <Text style={styles.textHeader}>Hygiene</Text>
        </View>
          <View style={[styles.board,{marginTop: height < 700 ? 180 : 200,}]}>
          <Image style={styles.logo} source={require('../../assets/hygiene/board.png')} />
          <View style={styles.checkWrapper}>
           <TouchableOpacity onPress={() =>  {
              handleFeed('fur')
              }
            }>
            <LinearGradient
              colors={['#FFE089', '#FECE68']}
              style={styles.check}
            >
              <Image source={require('../../assets/hygiene/fur.png')} />
              <Text style={styles.textCheck}>Fur Brushing</Text>
              <Image 
                source={
                  clean.fur
                    ? require('../../assets/feeding/checkOn.png')
                    : require('../../assets/feeding/checkOff.png')
                }
              />
              </LinearGradient>
            </TouchableOpacity>
             <TouchableOpacity onPress={() =>  {
              handleFeed('cage')
              }
            }>
            <LinearGradient
              colors={['#FFE089', '#FECE68']}
              style={styles.check}
            >
               <Image source={require('../../assets/hygiene/cage.png')} />
              <Text style={styles.textCheck}>Cage Cleaning</Text>
              <Image 
                source={
                  clean.cage
                    ? require('../../assets/feeding/checkOn.png')
                    : require('../../assets/feeding/checkOff.png')
                }
              />
              </LinearGradient>
            </TouchableOpacity>
            <View style={styles.lastWrapper}>
              <Text style={styles.textCheck}>Last cleaning</Text>
              <View style={styles.lastDateWrapper}>
              <Text style={styles.textTime}>{tomorrowDate}</Text>
              <TouchableOpacity onPress={() =>  {
                setIsCalendarVisible(true);
                }
              }>
                <Image source={require('../../assets/hygiene/date.png')} />
              </TouchableOpacity>
            </View>
          </View>
          </View>
    
        </View>
        <CustomCalendarModal
          visible={isCalendarVisible}
          onClose={() => setIsCalendarVisible(false)}
          history={cleanHistory.reduce((acc, date) => {
            acc[date] = { marked: true };
            return acc;
          }, {})}
          onDayPress={(date) => console.log('Selected date:', date)} // Для отладки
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
    // justifyContent: 'center',
  },
  header: {
    width: '100%',
    alignItems: 'center',
    // marginBottom: 40,
    zIndex: 999,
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
    // marginTop: 180,
    // marginBottom: 260,
  },
  logo: {
     position: 'absolute',
     bottom: -400,
  },
  checkWrapper: {
    position: 'absolute',
    top: 130,
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  check: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // padding: 8,
    borderRadius: 12,
    width: 260, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // Для Android
  },
  textCheck: {
    fontSize: 20,
    color: '#7E2F00',
    fontWeight: 900,
  },
  textTime: {
    fontSize: 18,
    color: '#7E2F00',
    fontWeight: 600,
  },
  lastWrapper: {
    marginTop: 10,
    width: 260,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastDateWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
});

export default HygieneScreen;