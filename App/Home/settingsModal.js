import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import styles from './settings.styles';
import PickerModal from './PickerModal';
import { useFood } from '../../src/FoodContext';
import { calculateDailyCalories, calculateWater, calculateMacros } from '../../src/nutritionCalculator';

export default function SettingsModal({ visible, onClose }) {
  const [activePicker, setActivePicker] = useState(null);

  const { settings, setSettings } = useFood();

  // Настройки пользователя (локальные состояния для UI)
  const [age, setAge] = useState(settings?.age);
  const [weight, setWeight] = useState(settings?.weight);
  const [height, setHeight] = useState(settings?.height);
  const [activityLevel, setActivityLevel] = useState(settings?.activityLevel);
  const [goal, setGoal] = useState(settings?.goal);
  const [workoutsPerWeek, setWorkoutsPerWeek] = useState(settings?.workoutsPerWeek);
  const [gender, setGender] = useState(settings?.gender);

  // Результаты расчётов
  const [calories, setCalories] = useState(settings?.calories);
  const [water, setWater] = useState(settings?.water);
  const [macros, setMacros] = useState({
    protein: settings?.protein,
    fat: settings?.fat,
    carbs: settings?.carbs,
  });

  // Синхронизация локальной формы с глобальными настройками
  useEffect(() => {
    if (!settings) return;
    setAge(settings.age);
    setWeight(settings.weight);
    setHeight(settings.height);
    setActivityLevel(settings.activityLevel);
    setGoal(settings.goal);
    setWorkoutsPerWeek(settings.workoutsPerWeek);
    setGender(settings.gender);
    setCalories(settings.calories);
    setWater(settings.water);
    setMacros({ protein: settings.protein, fat: settings.fat, carbs: settings.carbs });
  }, [settings]);

  // Опции для Picker
  const ageOptions = Array.from({ length: 83 }, (_, i) => ({ label: `${i + 18}`, value: i + 18 }));
  const weightOptions = Array.from({ length: 200 }, (_, i) => ({ label: `${i + 30} кг`, value: i + 30 }));
  const heightOptions = Array.from({ length: 100 }, (_, i) => ({ label: `${i + 140} см`, value: i + 140 }));
  const activityOptions = [
    { label: 'Малоподвижный', value: 'low', description: 'Офисная работа' },
    { label: 'Умеренно активный', value: 'medium', description: 'Частые прогулки' },
    { label: 'Очень активный', value: 'high', description: 'Физический труд' },
  ];
  const activityOptionObj = activityOptions.find(o => o.value === activityLevel) || null;
  const activityLabel = activityOptionObj?.label || activityLevel;
  const activityDescription = activityOptionObj?.description || '';
  const goalOptions = ['Поддержка веса', 'Похудение', 'Набор веса'].map(v => ({ label: v, value: v }));
  const workoutsOptions = Array.from({ length: 8 }, (_, i) => ({ label: `${i}`, value: i }));
  const genderOptions = ['Мужской', 'Женский'].map(v => ({ label: v, value: v }));

  // Функция для пересчета всех показателей
  const recalc = () => {
    const newSettings = { age, weight, height, activityLevel, goal, workoutsPerWeek, gender };
    const cals = calculateDailyCalories(newSettings);
    const waterV = calculateWater(newSettings);
    const macrosRes = calculateMacros({ calories: cals });
    setCalories(cals);
    setWater(waterV);
    setMacros(macrosRes);
    // Обновляем глобальные настройки и сохраняем
    setSettings({ ...newSettings, calories: cals, water: waterV, ...macrosRes });
  };

  // Пересчет при изменении любой настройки
  useEffect(() => {
    recalc();
  }, [age, weight, height, activityLevel, goal, workoutsPerWeek, gender]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      {/* Затемнение */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <SafeAreaView style={styles.modalContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Настройки</Text>
          <TouchableOpacity onPress={onClose} style={styles.tabButton}>
            <Ionicons name="close" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* Скролл */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Настройки */}
          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('gender')}>
            <Text style={styles.sectionTitle}>Пол</Text>
            <Text style={styles.sectionDescription}>{gender}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('age')}>
            <Text style={styles.sectionTitle}>Возраст</Text>
            <Text style={styles.sectionDescription}>{age}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('weight')}>
            <Text style={styles.sectionTitle}>Вес</Text>
            <Text style={styles.sectionDescription}>{weight} кг</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('height')}>
            <Text style={styles.sectionTitle}>Рост</Text>
            <Text style={styles.sectionDescription}>{height} см</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('activityLevel')}>
            <Text style={styles.sectionTitle}>Уровень активности</Text>
            <View style={styles.sectionRight}>
              <Text style={styles.sectionDescription}>{activityLabel}</Text>
              {activityDescription ? <Text style={styles.sectionDescriptionSmall}>{activityDescription}</Text> : null}
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('goal')}>
            <Text style={styles.sectionTitle}>Цель</Text>
            <Text style={styles.sectionDescription}>{goal}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('workouts')}>
            <Text style={styles.sectionTitle}>Тренировок в неделю</Text>
            <Text style={styles.sectionDescription}>{workoutsPerWeek}</Text>
          </TouchableOpacity>
          {/* Результаты */}
          <View style={styles.resultsContainer}>
            <Text style={[styles.title, { marginBottom: 16 }]}>Суточная норма</Text>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Калории</Text>
              <Text style={styles.resultValue}>{calories} ккал</Text>
            </View>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Вода</Text>
              <Text style={styles.resultValue}>{water} мл</Text>
            </View>

            <View style={styles.macrosCard}>
              <View style={styles.macrosRow}>
                <View style={styles.macroItem}>
                  <Text style={styles.macroValue}>{macros.protein} г</Text>
                  <Text style={styles.macroLabel}>Белки</Text>
                </View>
                <View style={styles.macroItem}>
                  <Text style={styles.macroValue}>{macros.fat} г</Text>
                  <Text style={styles.macroLabel}>Жиры</Text>
                </View>
                <View style={styles.macroItem}>
                  <Text style={styles.macroValue}>{macros.carbs} г</Text>
                  <Text style={styles.macroLabel}>Углеводы</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* PickerModal для каждого поля */}
      <PickerModal visible={activePicker === 'age'} title="Возраст" value={age} options={ageOptions} onChange={setAge} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'weight'} title="Вес" value={weight} options={weightOptions} onChange={setWeight} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'height'} title="Рост" value={height} options={heightOptions} onChange={setHeight} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'activityLevel'} title="Уровень активности" value={activityLevel} options={activityOptions} onChange={setActivityLevel} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'goal'} title="Цель" value={goal} options={goalOptions} onChange={setGoal} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'workouts'} title="Тренировок в неделю" value={workoutsPerWeek} options={workoutsOptions} onChange={setWorkoutsPerWeek} onClose={() => setActivePicker(null)} />
      <PickerModal visible={activePicker === 'gender'} title="Пол" value={gender} options={genderOptions} onChange={setGender} onClose={() => setActivePicker(null)} />
    </Modal>
  );
}
