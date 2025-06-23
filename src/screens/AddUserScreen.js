import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  TextInput,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import humsterLogo from '../helpers/humsterLogo';
import { HamsterContext } from '../context/HamsterContext';
import CustomCalendarModal from '../components/CustomCalendarModal';

const { width, height } = Dimensions.get('window');

const AddUserScreen = ({ navigation }) => {
  const { updateHamster, hamster } = useContext(HamsterContext);
  const [selectedHumster, setSelectedHumster] = useState(hamster.logo || null);
  const [selectedSex, setSelectedSex] = useState(hamster.gender || null);
  const [name, setName] = useState(hamster.name || '');
  const [breed, setBreed] = useState(hamster.breed || '');
  const [birthday, setBirthday] = useState(hamster.birthday || '');
  const [calendarVisible, setCalendarVisible] = useState(false);

  const handleSelectHamster = (item) => {
    setSelectedHumster(item.id);
  };

  const handleSave = () => {
    if (!selectedHumster || !name || !breed || !selectedSex || !birthday) {
      return;
    }

    updateHamster({
      name,
      breed,
      logo: humsterLogo.find((item) => item.id === selectedHumster)?.image,
      gender: selectedSex,
      birthday,
    });
    navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <Image style={{ marginTop: 20 }} source={require('../../assets/add/title.png')} />
        <View style={styles.board}>
          <Text style={styles.title}>CHOOSE APPEARANCE</Text>
          <View style={styles.wrapperHumster}>
            {humsterLogo.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.addButton,
                  {height: height < 700 ? 50 : 70, width: height < 700 ? 40 : 60, marginVertical: height < 700 ? 0 : 5},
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
            {birthday ?
              <Text style={styles.birthdayText}>
                {birthday}
              </Text>
              :
              <>
              <Image source={require('../../assets/add/calendar.png')} />
              <Text style={styles.birthdayText}>
                Birthday
              </Text>
              </>
            }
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
        <CustomCalendarModal
          visible={calendarVisible}
          onClose={() => setCalendarVisible(false)}
          history={{ [birthday]: { marked: true } }}
          onDayPress={(day) => {
            setBirthday(day);
            setCalendarVisible(false);
          }}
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

export default AddUserScreen;