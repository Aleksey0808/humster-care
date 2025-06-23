

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  FlatList,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HamsterContext } from '../context/HamsterContext';
import MeetModal from '../components/MeetModal';
import humsterLogo from '../helpers/humsterLogo';

const MeetScreen = ({ navigation }) => {
  const { hamsters } = useContext(HamsterContext);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingHamster, setEditingHamster] = useState(null);
  console.log('Platform', Platform.OS === 'ios')

  const openEditModal = (hamster) => {
    setEditingHamster(hamster);
    setIsModalVisible(true);
  };

  const renderHamsterCard = ({ item }) => {
    const logo = humsterLogo.find((logo) => logo.id === item.logo)?.image || null;

    return (
      <View style={styles.card}>
        <View style={styles.logoContainer}>
          {logo ? (
            <Image source={logo} style={[styles.hamsterLogo, {padding: Platform.OS === 'ios' ? 0 : 20}]} />
          ) : (
            <Text style={styles.noLogoText}>No Logo</Text>
          )}
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.textWrapper}>
            <Text style={styles.infoText}>Name: {item.name}</Text>
            <Text style={styles.infoText}>Breed: {item.breed}</Text>
            <Text style={styles.infoText}>Gender: {item.gender}</Text>
            <Text style={styles.infoText}>Birthday: {item.birthday}</Text>
          </View>
          <TouchableOpacity style={styles.editButton} onPress={() => openEditModal(item)}>
            <Image source={require('../../assets/meet/edit.png')} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <Image source={require('../../assets/meet/logo.png')} style={styles.logo} />
        <FlatList
          data={hamsters}
          renderItem={renderHamsterCard}
          keyExtractor={(item) => item.id}
          style={styles.flatList}
          contentContainerStyle={styles.flatListContent}
        />
        <MeetModal
          visible={isModalVisible}
          onClose={() => {
            setIsModalVisible(false);
            setEditingHamster(null);
          }}
          editingHamster={editingHamster}
        />
        <TouchableOpacity 
          onPress={() => setIsModalVisible(true)}
          style={styles.addButton}>
          <Image source={require('../../assets/meet/add.png')} />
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
    padding: 20,
    alignItems: 'center',
  },
  logo: {
    resizeMode: 'contain',
    marginBottom: 20,
  },
  flatList: {
    width: '100%',
    marginTop: 20,
  },
  flatListContent: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FCB737',
    borderRadius: 15,
    borderWidth: 8,
    borderColor: '#F19F2E',
    marginBottom: 15,
    padding: 10,
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 30,
  },
  hamsterLogo: {
    resizeMode: 'contain',
    // padding: 20,
    height: 90,
    width: 60,
  },
  noLogoText: {
    color: '#7E2F00',
    fontSize: 14,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWrapper: {

  },
  editButton: {
    justifyContent: 'flex-end'
  },
  infoText: {
    color: '#7E2F00',
    fontSize: 18,
    marginBottom: 5,
    fontWeight: 900,
  },
  addButton: {
    marginTop: 'auto',
    marginBottom: 80,
  },
});

export default MeetScreen;