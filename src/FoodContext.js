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
  const STORAGE_KEY_WATER = '@food_water';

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
  // null = loading, true = first launch, false = not first
  const [isFirstLaunch, setIsFirstLaunch] = useState(null);
  useEffect(() => {
    const loadFirst = async () => {
      try {
        const val = await AsyncStorage.getItem(STORAGE_KEY_FIRSTLAUNCH);
        setIsFirstLaunch(val !== 'true');
      } catch (e) {
        console.log('Ошибка загрузки флага первого запуска', e);
        setIsFirstLaunch(false);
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

  // Вода по датам (ml)
  const [waterData, setWaterData] = useState({});

  // Загрузка воды при старте
  useEffect(() => {
    const loadWater = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY_WATER);
        if (json) setWaterData(JSON.parse(json));
      } catch (e) {
        console.log('Ошибка загрузки воды', e);
      }
    };
    loadWater();
  }, []);

  // Сохранение воды при изменении
  useEffect(() => {
    const saveWater = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY_WATER, JSON.stringify(waterData));
      } catch (e) {
        console.log('Ошибка сохранения воды', e);
      }
    };
    saveWater();
  }, [waterData]);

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

  // Вода: операции по дате
  const getWater = (date) => {
    return waterData[date] || 0;
  };

  const setWaterForDate = (date, value) => {
    setWaterData(prev => ({ ...prev, [date]: value }));
  };

  const addWater = (date, amount) => {
    setWaterData(prev => {
      const prevVal = prev[date] || 0;
      return { ...prev, [date]: prevVal + amount };
    });
  };

  const removeWater = (date, amount) => {
    setWaterData(prev => {
      const prevVal = prev[date] || 0;
      const next = Math.max(0, prevVal - amount);
      return { ...prev, [date]: next };
    });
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
    <FoodContext.Provider value={{
      data,
      addEntry,
      removeEntry,
      settings,
      updateSettings,
      setSettings: updateSettings,
      isFirstLaunch,
      markFirstLaunchDone,
      waterData,
      getWater,
      setWaterForDate,
      addWater,
      removeWater
    }}>
      {children}
    </FoodContext.Provider>
  );
};
