import React, { useState, useEffect } from 'react';
import { Modal, Text, View, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';

const { width, height } = Dimensions.get('window');

const ModalInfo = ({ isVisible, onClose}) => {

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
    <View style={styles.container}>
      <View style={styles.wrapper}>
      <Image style={styles.board} source={require('../../assets/modal/board.png')} />
      <Text style={styles.title}>Not enough coins!</Text>
      </View>
        <TouchableOpacity style={styles.ok} onPress={onClose}>
            <Image source={require('../../assets/modal/ok.png')} />
        </TouchableOpacity>
    </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.67)',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 200,
  },
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {

  },
  title: {
  position: 'absolute',
  color: '#7E2F00',
  fontSize: 18,
  fontWeight: 900,
  }
});

export default ModalInfo;