import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const HamsterContext = createContext();

export const HamsterProvider = ({ children }) => {
  const [hamster, setHamster] = useState({
    name: '',
    breed: '',
    logo: null,
    gender: '',
    birthday: '',
  });
  const [hamsters, setHamsters] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedHamster, savedHamsters] = await Promise.all([
          AsyncStorage.getItem('hamster'),
          AsyncStorage.getItem('hamsters'),
        ]);
        if (savedHamster !== null) {
          setHamster(JSON.parse(savedHamster));
        }
        if (savedHamsters !== null) {
          setHamsters(JSON.parse(savedHamsters));
        }
      } catch (e) {
        console.log('Error loading hamster data from AsyncStorage:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('hamster', JSON.stringify(hamster)),
          AsyncStorage.setItem('hamsters', JSON.stringify(hamsters)),
        ]);
      } catch (e) {
        console.log('Error saving hamster data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [hamster, hamsters]);

  const updateHamster = (newData) => {
    setHamster((prev) => ({ ...prev, ...newData }));
  };

  const addHamster = (newHamster) => {
    setHamsters((prev) => [...prev, { ...newHamster, id: Date.now().toString() }]);
  };

  const updateArrayHamster = (id, newData) => {
    setHamsters((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...newData } : h))
    );
  };

  const removeHamster = (id) => {
    setHamsters((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <HamsterContext.Provider
      value={{ hamster, hamsters, updateHamster, addHamster, updateArrayHamster, removeHamster }}
    >
      {children}
    </HamsterContext.Provider>
  );
};
