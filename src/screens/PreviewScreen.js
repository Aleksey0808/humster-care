
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
                source={require('../../assets/splash.png')}
                style={styles.backgroundImg}
              >
                <View style={styles.progressContainer}>
                  <Progress.Bar
                    progress={progress} 
                    width={200} 
                    height={8}
                    color="#f5b51b" 
                    unfilledColor="#7f1bf5" 
                    borderWidth={2} 
                    borderColor='#f51baa'
                    borderRadius={30} 
                    animated={true} 
                  />
                </View>
              </ImageBackground>
  );
};

const styles = StyleSheet.create({
   backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 100, 
  },
});

export default PreviewScreen;
