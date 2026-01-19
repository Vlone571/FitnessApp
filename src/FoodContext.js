import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FoodContext = createContext();

export const useFood = () => useContext(FoodContext);

export const FoodProvider = ({ children }) => {
  const [data, setData] = useState({});

  const STORAGE_KEY = '@food_data';

  // Загрузка данных при старте приложения
  useEffect(() => {
    const loadData = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setData(JSON.parse(json));
      } catch (e) {
        console.log('Ошибка загрузки данных', e);
      }
    };
    loadData();
  }, []);

  // Сохранение данных при каждом изменении
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {
        console.log('Ошибка сохранения данных', e);
      }
    };
    saveData();
  }, [data]);

  const addEntry = (date, entry) => {
    setData(prev => {
      const prevEntries = prev[date] || [];
      return { ...prev, [date]: [...prevEntries, entry] };
    });
  };

  const removeEntry = (date, id) => {
    setData(prev => {
      const updated = prev[date].filter(e => e.id !== id);
      return { ...prev, [date]: updated };
    });
  };

  return (
    <FoodContext.Provider value={{ data, addEntry, removeEntry }}>
      {children}
    </FoodContext.Provider>
  );
};
