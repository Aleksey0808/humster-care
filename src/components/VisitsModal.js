import React, { useState, useContext } from 'react';
import { View, TextInput, TouchableOpacity, Text, Modal, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { TaskContext } from '../context/TaskContext';

const VisitsModal = ({ visible, onClose }) => {
  const { addTask } = useContext(TaskContext);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleAddVisit = () => {
    if (description.trim() && date.trim()) {
      addTask({ description, date });
      setDescription('');
      setDate('');
      onClose();
    }
  };

  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
    <TouchableWithoutFeedback onPress={onClose}>
      <View style={styles.modalOverlay}>

        <View style={styles.modalContent}>
            <Text style={styles.title}>Visit</Text>
           <TextInput
            style={styles.input}
            placeholder="Date (YYYY.MM.DD)"
            placeholderTextColor="#fff"
            value={date}
            onChangeText={setDate}
          />
          <TextInput
            style={[styles.input, { height: 110, }]}
            placeholder="Additional Notes"
            placeholderTextColor="#fff"
            value={description}
            onChangeText={setDescription}
            textAlignVertical="top"
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddVisit}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  title: {
    color: '#F08803',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'left',
    width: '100%',
    marginBottom: 20,
  },
  modalContent: {
    backgroundColor: '#372974',
    borderRadius: 23,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#7526B4',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#F08803',
    borderRadius: 60,
    padding: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#7526B4',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default VisitsModal;