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
import { useGame } from '../context/GameContext';
import LinearGradient from 'react-native-linear-gradient';
import hamsterActivities from '../helpers/hamsterActivities'
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const TrainingScreen = ({ navigation }) => {
  const { lastResetDate } = useGame();
  const [dailyActivity, setDailyActivity] = useState(null);
  const [isTrainingCompleted, setIsTrainingCompleted] = useState(false);

useEffect(() => {
  const loadDailyActivity = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const savedDate = await AsyncStorage.getItem('dailyActivityDate');
      const savedTraining = await AsyncStorage.getItem('trainingCompleted');
      if (savedTraining && JSON.parse(savedTraining).date === today) {
        setIsTrainingCompleted(JSON.parse(savedTraining).completed);
      } else {
        setIsTrainingCompleted(false);
      }

      let activity;
      if (savedDate === today) {
        const savedActivity = await AsyncStorage.getItem('dailyActivity');
        if (savedActivity) {
          activity = JSON.parse(savedActivity);
        }
      } else {
        const randomIndex = Math.floor(Math.random() * hamsterActivities.length);
        activity = hamsterActivities[randomIndex];
        await AsyncStorage.setItem('dailyActivity', JSON.stringify(activity));
        await AsyncStorage.setItem('dailyActivityDate', today);
        await AsyncStorage.setItem('trainingCompleted', JSON.stringify({ date: today, completed: false }));
      }

      setDailyActivity(activity);
    } catch (e) {
      console.log('❌ Error loading daily activity:', e);
    }
  };

  loadDailyActivity();
}, [lastResetDate]);

const handleTraining = async () => {
  if (!isTrainingCompleted) {
    setIsTrainingCompleted(true);
    try {
      await AsyncStorage.setItem('trainingCompleted', JSON.stringify({ date: new Date().toISOString().split('T')[0], completed: true }));
    } catch (e) {
      console.log('❌ Error saving training completion:', e);
    }
  }
};

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <ScrollView style={{flex: 1, }}>
      <SafeAreaView style={[styles.container, {paddingBottom: height < 700 ? 40 : 0,}]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => {navigation.goBack()}} 
            style={styles.backButton}>
            <Image source={require('../../assets/header/back.png')} style={styles.image} />
          </TouchableOpacity>
          <Text style={styles.textHeader}>Play & Training</Text>
        </View>
         <Image source={require('../../assets/training/logo.png')} style={styles.logo} />
         <View style={styles.dailyWrapper}>
            <Image source={require('../../assets/training/daily.png')} style={styles.dailyBoard} />
            <View style={[styles.dailyTextWrapper, { position: 'absolute' }]}>
              <TouchableOpacity style={styles.check} onPress={() =>  {
                handleTraining();
                }
              }>
                <Image 
                  source={
                    isTrainingCompleted
                      ? require('../../assets/feeding/checkOn.png')
                      : require('../../assets/feeding/checkOff.png')
                  }
                />
              </TouchableOpacity>
              <View>
              <Text style={[styles.dailyTitle, { fontWeight: 'bold' }]}>
                  Playtime Tracker
              </Text>
              <Text style={[styles.dailyText, { fontWeight: 'bold' }]}>
                {dailyActivity ? dailyActivity.goal : 'Loading...'}
              </Text>
              <Text style={styles.dailyText}>
                {dailyActivity ? dailyActivity.description : ''}
              </Text>
              </View>
              <Text style={styles.dailyText}>
                {dailyActivity ? `Time: ${dailyActivity.duration}` : ''}
              </Text>
            </View>
            
         </View>
           <View style={styles.toyContainer}>
              <Image source={require('../../assets/training/toy.png')} style={styles.toy}/>
            <View style={styles.toyWrapper}>
              <Image source={require('../../assets/training/img1.png')} style={styles.image}/>
              <Text style={styles.toyText}>Running wheel</Text>
            </View>
            <View style={styles.toyWrapper}>
              <Image source={require('../../assets/training/img2.png')} style={styles.image}/>
              <Text style={styles.toyText}>Toilet paper tunnel</Text>
            </View>
            <View style={styles.toyWrapper}>
              <Image source={require('../../assets/training/img3.png')} style={styles.image}/>
              <Text style={styles.toyText}>Climbing ladder</Text>
            </View>
            <View style={styles.toyWrapper}>
              <Image source={require('../../assets/training/img4.png')} style={styles.image}/>
              <Text style={styles.toyText}>Cardboard hideout</Text>
            </View>
         </View>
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
    // justifyContent: 'center',
  },
  header: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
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
  logo: {
    marginBottom: 20,
  },
  dailyWrapper: {
    marginBottom: 40,
  },
  dailyTextWrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    gap: 20,
    paddingLeft: 20,
    width: 130,
    marginTop: 50,
  },
  dailyTitle: {
    fontSize: 14,
    color: '#b36705',
    fontWeight: 900,
  },
  dailyText: {
    textAlign: 'left',
    fontSize: 11,
  },
  toyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingTop: 30,
  },
  toyWrapper: {
    alignItems: 'center',
    width: 60,
  },
  toyText: {
    textAlign: 'center',
    fontSize: 10,
  },
  toy: {
    position: 'absolute'
  }
});

export default TrainingScreen;