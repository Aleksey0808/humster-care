import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  Image,
} from 'react-native';

const CustomCalendarModal = ({ visible, onClose, history, onDayPress }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, () => null);

  const changeMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

const formatDate = (day) => {
  const date = new Date(currentYear, currentMonth, day);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); 
  const dayStr = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${dayStr}`; 
};

  const markedDates = {};
  Object.keys(history).forEach((date) => {
    markedDates[date] = { marked: true };
  });

  const renderDay = ({ item }) => {
    if (!item) {
      return <View style={styles.dayEmpty} />;
    }

    const dateString = formatDate(item);
    const isMarked = markedDates[dateString]?.marked;
    const isSelected = false; 
    const isToday = dateString === new Date().toISOString().split('T')[0];

    return (
      <TouchableOpacity
        style={[
          styles.dayButton,
          isSelected && styles.daySelected,
          isToday && !isSelected && styles.dayToday,
        ]}
        onPress={() => {
          onClose();
          onDayPress(dateString);
        }}
      >
        <Text
          style={[
            styles.dayText,
            isSelected && styles.dayTextSelected,
            isToday && !isSelected && styles.dayTextToday,
        
          ]}
        >
          {item}
        </Text>
        {isMarked && <View style={styles.dot} />}
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      transparent={true}
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.container}>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => changeMonth(-1)}>
                <Text style={[styles.navText, ]}>{'<'}</Text>
              </TouchableOpacity>
              <Text style={[styles.headerText, ]}>
                {currentDate.toLocaleString('default', {
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
              <TouchableOpacity onPress={() => changeMonth(1)}>
                <Text style={[styles.navText, ]}>{'>'}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekDays}>
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
                <Text
                  key={day}
                  style={[styles.weekDayText, ]}
                >
                  {day}
                </Text>
              ))}
            </View>

            <FlatList
              data={[...emptyDays, ...days]}
              renderItem={renderDay}
              keyExtractor={(item, index) => index.toString()}
              numColumns={7}
              style={styles.calendar}
            />
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
             <Image source={require('../../assets/elements/close.png')}  />
          </TouchableOpacity>
        </View>
      </View>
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
    // backgroundColor: '#1A2339',
    borderRadius: 10,
    padding: 10,
    width: '90%',
    maxHeight: '80%',
  },
  container: {
    backgroundColor: '#372974',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingTop: 60,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  navText: {
    color: '#01A2FF',
    fontSize: 20,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  weekDayText: {
    color: '#d3d3d9',
    fontSize: 14,
    width: '14.28%',
    textAlign: 'center',
  },
  calendar: {
    flexGrow: 0,
  },
  dayButton: {
    width: '14.28%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayEmpty: {
    width: '14.28%',
    height: 40,
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  daySelected: {
    backgroundColor: '#01A2FF',
    borderRadius: 20,
  },
  dayToday: {
    borderWidth: 1,
    borderColor: '#01A2FF',
    borderRadius: 20,
  },
  dayTextSelected: {
    color: '#FFFFFF',
  },
  dayTextToday: {
    color: '#01A2FF',
  },
  dot: {
    width: 4,
    height: 4,
    backgroundColor: '#01A2FF',
    borderRadius: 2,
    position: 'absolute',
    bottom: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
});

export default CustomCalendarModal;