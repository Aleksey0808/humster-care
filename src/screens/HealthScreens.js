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
import { TaskContext } from '../context/TaskContext'; 
import VisitsModal from '../components/VisitsModal';

const { width, height } = Dimensions.get('window');

const HealthScreens = ({ navigation }) => {
  const { tasks } = useContext(TaskContext); 
  const [isModalVisible, setIsModalVisible] = useState(false);

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => {navigation.goBack()}} 
            style={styles.backButton}>
            <Image source={require('../../assets/header/back.png')} style={styles.image} />
          </TouchableOpacity>
          <Text style={styles.textHeader}>Health</Text>
        </View>
          <Image source={require('../../assets/health/roof.png')} style={styles.roof} />
          <View style={[styles.healthContainer, {bottom: height < 700 ? 0 : 200, top: height < 700 ? 100 : 400,}]}>
            <Image source={require('../../assets/health/board.png')} style={styles.board} />
      
          <TouchableOpacity 
            onPress={() => setIsModalVisible(true)}
            style={[styles.addButton, {top: height < 700 ? 100 : 20}]}>
            <Image source={require('../../assets/health/add.png')} />
          </TouchableOpacity>
          <View style={styles.taskContainer}>
            <FlatList
              data={tasks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.taskItem}>
                  <Image source={require('../../assets/health/listLogo.png')} style={styles.taskLogo} />
                  <View style={styles.taskTextContainer}>
                    <Text style={styles.taskText}>Vet Visits</Text>
                    <Text style={styles.taskText}>Last visit: {item.date}</Text>
                    <Text style={styles.taskText}>Notes: {item.description}</Text>
                  </View>
                </View>
              )}
              ListEmptyComponent={<Text style={styles.taskText}>No visits yet</Text>}
            />
          </View> 
        </View>
        <VisitsModal
          visible={isModalVisible}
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
  healthContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    // top: 100,
    // bottom: 200,
  },
  board: {

  },
  addButton: {
    position: 'absolute',
    // top: 60,
    right: 20,
  },
  taskContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    zIndex: 999,
  },
  taskTextContainer: {
    zIndex: 999,
    color: '#7E2F00',
    fontSize: 16,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 10,
  },
});

export default HealthScreens;