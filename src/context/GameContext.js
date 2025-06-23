import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [cleanHistory, setCleanHistory] = useState([]);
  const [coins, setCoins] = useState(0);
  const [food, setFood] = useState({ morning: false, afternoon: false, evening: false });
  const [clean, setClean] = useState({ fur: false, cage: false });
  const [lastResetDate, setLastResetDate] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedCoins, savedFood, savedDate, savedHistory, savedClean] = await Promise.all([
          AsyncStorage.getItem('coins'),
          AsyncStorage.getItem('food'),
          AsyncStorage.getItem('lastResetDate'),
          AsyncStorage.getItem('cleanHistory'),
          AsyncStorage.getItem('clean'),
        ]);
        if (savedCoins !== null) setCoins(parseInt(savedCoins));
        if (savedFood !== null) setFood(JSON.parse(savedFood));
        if (savedClean !== null) setClean(JSON.parse(savedClean));
        if (savedDate !== null) setLastResetDate(savedDate);
        if (savedHistory !== null) {
          const history = JSON.parse(savedHistory);
          const formattedHistory = history.map((date) => date.replace(/-/g, '.'));
          setCleanHistory(formattedHistory);
        }
        console.log('Loaded data:', { savedCoins, savedFood, savedClean, savedDate, savedHistory });
      } catch (e) {
        console.log('❌ Load error:', e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const saveData = async () => {
      try {
        await Promise.all([
          AsyncStorage.setItem('coins', coins.toString()),
          AsyncStorage.setItem('food', JSON.stringify(food)),
          AsyncStorage.setItem('clean', JSON.stringify(clean)),
          AsyncStorage.setItem('cleanHistory', JSON.stringify(cleanHistory)),
          AsyncStorage.setItem('lastResetDate', lastResetDate || ''),
        ]);
        console.log('✅ Data saved');
      } catch (e) {
        console.log('❌ Save error:', e);
      }
    };
    saveData();
  }, [coins, food, clean, cleanHistory, lastResetDate, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    const checkReset = async () => {
      const today = new Date().toISOString().split('T')[0];
      console.log('Checking reset:', { today, lastResetDate });
      if (lastResetDate !== today) {
        const resetFood = { morning: false, afternoon: false, evening: false };
        const resetClean = { fur: false, cage: false };

        setFood(resetFood);
        setClean(resetClean);
        setLastResetDate(today);

        try {
          await Promise.all([
            AsyncStorage.setItem('food', JSON.stringify(resetFood)),
            AsyncStorage.setItem('clean', JSON.stringify(resetClean)),
            AsyncStorage.setItem('lastResetDate', today),
          ]);
          console.log('✅ Reset completed');
        } catch (e) {
          console.log('❌ Reset error:', e);
        }
      }
    };

    checkReset();
    const interval = setInterval(checkReset, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [isLoaded, lastResetDate]);

  const addClean = (type) => {
    if (!clean[type]) {
      const updatedClean = { ...clean, [type]: true };
      setClean(updatedClean);
      console.log('Updated clean:', updatedClean);

      const today = new Date().toISOString().split('T')[0];
      if (!cleanHistory.includes(today)) {
        const updatedHistory = [...cleanHistory, today];
        setCleanHistory(updatedHistory);
        AsyncStorage.setItem('cleanHistory', JSON.stringify(updatedHistory)).catch((e) =>
          console.log('❌ Error saving cleanHistory:', e)
        );
      }
      AsyncStorage.setItem('clean', JSON.stringify(updatedClean)).catch((e) =>
        console.log('❌ Error saving clean:', e)
      );
    }
  };

  const addFood = (meal) => {
    if (coins > 0 && !food[meal]) {
      setFood((prev) => ({ ...prev, [meal]: true }));
      setCoins((prev) => prev - 1);
    }
  };

  const addCoins = (coin) => {
    setCoins((prev) => prev + coin);
  };

  return (
    <GameContext.Provider
      value={{
        coins,
        food,
        clean,
        addFood,
        addClean,
        addCoins,
        cleanHistory,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);