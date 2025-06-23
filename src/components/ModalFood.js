import React, { useState, useEffect } from 'react';
import { Modal, View, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import food from '../helpers/food';

const { width, height } = Dimensions.get('window');

const ModalFood = ({ isVisible, onClose}) => {
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * food.length);
    setSelectedFood(food[randomIndex].image);
  }, [onClose]);

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
    <View style={styles.container}>
      <Image style={styles.got} source={require('../../assets/modalFood/got.png')} />
      <View style={styles.content}>
        <Image style={styles.sparks} source={require('../../assets/modalFood/sparks.png')} />
          <Image
            source={selectedFood}
            style={styles.image}
          />
        
      </View>
        <TouchableOpacity style={[styles.ok, {marginTop: height < 700 ? 0 : 80}]} onPress={onClose}>
            <Image source={require('../../assets/modalFood/ok.png')} />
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
    marginVertical: 40,
  },
  got: {
    marginBottom: 40,
  },
  ok: {
    // marginTop: 80,
  },
  sparks: {
    position: 'absolute',
  },
});

export default ModalFood;