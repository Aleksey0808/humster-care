import React, { useState, useContext, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, Modal, StyleSheet, TouchableWithoutFeedback, Image } from 'react-native';
import humsterLogo from '../helpers/humsterLogo';
import { HamsterContext } from '../context/HamsterContext';
import CustomCalendarModal from './CustomCalendarModal';

const MeetModal = ({ visible, onClose, editingHamster }) => {
  const { addHamster, updateArrayHamster } = useContext(HamsterContext);
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');
  const [birthday, setBirthday] = useState('');
  const [selectedSex, setSelectedSex] = useState('');
  const [selectedHumster, setSelectedHumster] = useState(null);
  const [calendarVisible, setCalendarVisible] = useState(false);

  useEffect(() => {
    if (editingHamster) {
      setName(editingHamster.name || '');
      setBreed(editingHamster.breed || '');
      setBirthday(editingHamster.birthday || '');
      setSelectedSex(editingHamster.gender || '');
      setSelectedHumster(editingHamster.logo || null);
    } else {
      setName('');
      setBreed('');
      setBirthday('');
      setSelectedSex('');
      setSelectedHumster(null);
    }
  }, [editingHamster]);

  const handleSelectHamster = (item) => {
    setSelectedHumster(item.id);
  };

const handleSave = () => {
  if (name.trim() && breed.trim() && selectedSex && birthday && selectedHumster) {
    const hamsterData = {
      name,
      breed,
      logo: selectedHumster,
      gender: selectedSex,
      birthday,
    };
    if (editingHamster && editingHamster.id) {
      updateArrayHamster(editingHamster.id, hamsterData); 
    } else {
      addHamster(hamsterData); 
    }
    setName('');
    setBreed('');
    setSelectedSex('');
    setBirthday('');
    setSelectedHumster(null);
    onClose();
  } else {
    console.log('Please fill all fields:', { name, breed, selectedSex, birthday, selectedHumster });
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
            <View style={styles.board}>
              <Text style={styles.title}>CHOOSE APPEARANCE</Text>
              <View style={styles.wrapperHumster}>
                {humsterLogo.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.addButton,
                      selectedHumster === item.id && styles.selectedButton,
                    ]}
                    onPress={() => handleSelectHamster(item)}
                  >
                    <Image source={item.image} style={styles.humsterImage} />
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.sexWrapper}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Name"
                  placeholderTextColor="#7E2F00"
                  value={name}
                  onChangeText={setName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Breed"
                  placeholderTextColor="#7E2F00"
                  value={breed}
                  onChangeText={setBreed}
                />
              </View>
              <View style={styles.inputContainer}>
                <TouchableOpacity
                  style={styles.birthday}
                  onPress={() => setCalendarVisible(true)}
                >
                  {birthday ? (
                    <Text style={styles.birthdayText}>{birthday}</Text>
                  ) : (
                    <>
                      <Image source={require('../../assets/add/calendar.png')} />
                      <Text style={styles.birthdayText}>Birthday</Text>
                    </>
                  )}
                </TouchableOpacity>
                <View style={styles.sexWrapper}>
                  <TouchableOpacity
                    onPress={() => setSelectedSex('male')}
                    style={[
                      styles.sex,
                      selectedSex === 'male' && styles.selectedSex,
                    ]}
                  >
                    <Image source={require('../../assets/add/male.png')} />
                    <Text style={styles.textSex}>Male</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setSelectedSex('female')}
                    style={[
                      styles.sex,
                      selectedSex === 'female' && styles.selectedSex,
                    ]}
                  >
                    <Image source={require('../../assets/add/female.png')} />
                    <Text style={styles.textSex}>Female</Text>
                  </TouchableOpacity>
                </View>
              </View>
              </View>
              <TouchableOpacity style={styles.nextButton} onPress={handleSave}>
                <Image source={require('../../assets/add/add.png')} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
      <CustomCalendarModal
        visible={calendarVisible}
        onClose={() => setCalendarVisible(false)}
        history={{ [birthday]: { marked: true } }}
        onDayPress={(day) => {
          setBirthday(day);
          setCalendarVisible(false);
        }}
      />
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
  modalContent: {

  },
  board: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9de70',
    padding: 20,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: '#F19F2E',
  },
  wrapperHumster: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    width: '80%',
    marginBottom: 20,
  },
  addButton: {
    width: 60,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  selectedButton: {
    borderWidth: 3,
    borderColor: '#C70991',
    borderRadius: 10,
  },
  humsterImage: {
    width: 50,
    height: 70,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7E2F00',
    marginBottom: 20,
  },
    sexWrapper: {
    flexDirection: 'row',
    gap: 20,
  },
  inputContainer: {
    alignItems: 'center',
    gap: 10,
  },
  input: {
    backgroundColor: '#FFCE6A',
    borderRadius: 10,
    padding: 10,
    color: '#7E2F00',
    fontSize: 16,
    borderWidth: 4,
    borderColor: '#F19F2E',
    width: 140,
    textAlign: 'center',
  },
  sexWrapper: {
    flexDirection: 'row',
    gap: 20,
  },
  sex: {
    height: 50,
    width: 55,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: '#FFCE6A',
    borderRadius: 10,
    borderWidth: 4,
    borderColor: '#F19F2E',
  },
  selectedSex: {
    borderWidth: 3,
    borderColor: '#C70991',
    borderRadius: 10,
  },
  textSex: {
    fontSize: 12,
    color: '#7E2F00',
  },
  nextButton: {
    marginTop: 40,
  },
  birthday: {
    flexDirection: 'row',
    height: 50,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFCE6A',
    borderRadius: 10,
    borderWidth: 4,
    borderColor: '#F19F2E',
  },
  birthdayText: {
    fontSize: 16,
    color: '#7E2F00',
  }
});

export default MeetModal;