import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const defaultSettings = {
  age: 21,
  weight: 80,
  height: 172,
  activityLevel: 'Средний',
  goal: 'Поддержка веса',
  workoutsPerWeek: 3,
  calories: 2751,
  water: 2400,
  protein: 138,
  fat: 76,
  carbs: 378,
  gender: 'Мужской'
};

const FoodContext = createContext();

export const useFood = () => useContext(FoodContext);

export const FoodProvider = ({ children }) => {
  const [data, setData] = useState({});
  const [settings, setSettings] = useState(defaultSettings);

  const STORAGE_KEY = '@food_data';
  const STORAGE_KEY_SETTINGS = '@food_settings';
  const STORAGE_KEY_FIRSTLAUNCH = '@first_launch_done';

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

  // Загрузка настроек при старте
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY_SETTINGS);
        if (json) {
          setSettings(JSON.parse(json));
        }
      } catch (e) {
        console.log('Ошибка загрузки настроек', e);
      }
    };
    loadSettings();
  }, []);

  // Загрузка флага первого запуска
  const [isFirstLaunch, setIsFirstLaunch] = useState(true);
  useEffect(() => {
    const loadFirst = async () => {
      try {
        const val = await AsyncStorage.getItem(STORAGE_KEY_FIRSTLAUNCH);
        setIsFirstLaunch(val !== 'true');
      } catch (e) {
        console.log('Ошибка загрузки флага первого запуска', e);
      }
    };
    loadFirst();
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

  // Сохранение настроек при изменении
  useEffect(() => {
    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
      } catch (e) {
        console.log('Ошибка сохранения настроек', e);
      }
    };
    saveSettings();
  }, [settings]);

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

  const updateSettings = (patch) => {
    setSettings(prev => ({ ...prev, ...patch }));
  };

  const markFirstLaunchDone = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_FIRSTLAUNCH, 'true');
      setIsFirstLaunch(false);
    } catch (e) {
      console.log('Ошибка сохранения флага первого запуска', e);
    }
  };

  return (
    <FoodContext.Provider value={{ data, addEntry, removeEntry, settings, updateSettings, setSettings: updateSettings, isFirstLaunch, markFirstLaunchDone }}>
      {children}
    </FoodContext.Provider>
  );
};
