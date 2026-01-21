import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import styles from './OnboardingModal.styles';
import PickerModal from './Home/PickerModal';
import { useFood } from '../src/FoodContext';
import { calculateDailyCalories, calculateWater, calculateMacros } from '../src/nutritionCalculator';

export default function OnboardingModal() {
  const { settings, updateSettings, isFirstLaunch, markFirstLaunchDone } = useFood();
  if (isFirstLaunch !== true) return null;

  const [activePicker, setActivePicker] = useState(null);

  // Локальные состояния для формы
  const [age, setAge] = useState(settings?.age ?? 21);
  const [weight, setWeight] = useState(settings?.weight ?? 80);
  const [height, setHeight] = useState(settings?.height ?? 172);
  const [activityLevel, setActivityLevel] = useState(settings?.activityLevel ?? 'Средний');
  const [goal, setGoal] = useState(settings?.goal ?? 'Поддержка веса');
  const [workoutsPerWeek, setWorkoutsPerWeek] = useState(settings?.workoutsPerWeek ?? 3);
  const [gender, setGender] = useState(settings?.gender ?? 'Мужской');

  // Пересчитанные результаты
  const [calories, setCalories] = useState(settings?.calories ?? 2751);
  const [water, setWater] = useState(settings?.water ?? 2400);
  const [macros, setMacros] = useState({
    protein: settings?.protein ?? 138,
    fat: settings?.fat ?? 76,
    carbs: settings?.carbs ?? 378,
  });

  // Опции для Picker
  const ageOptions = Array.from({ length: 83 }, (_, i) => ({ label: `${i + 18}`, value: i + 18 }));
  const weightOptions = Array.from({ length: 200 }, (_, i) => ({ label: `${i + 30} кг`, value: i + 30 }));
  const heightOptions = Array.from({ length: 100 }, (_, i) => ({ label: `${i + 140} см`, value: i + 140 }));
  const activityOptions = ['Низкий', 'Средний', 'Высокий'].map(v => ({ label: v, value: v }));
  const goalOptions = ['Поддержка веса', 'Диета', 'Набор веса'].map(v => ({ label: v, value: v }));
  const workoutsOptions = Array.from({ length: 7 }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }));
  const genderOptions = ['Мужской', 'Женский'].map(v => ({ label: v, value: v }));

  // Функция пересчета всех показателей
  const recalc = () => {
    const newSettings = { age, weight, height, activityLevel, goal, workoutsPerWeek, gender };
    setCalories(calculateDailyCalories(newSettings));
    setWater(calculateWater(newSettings));
    setMacros(calculateMacros(newSettings));
  };

  useEffect(() => {
    recalc();
  }, [age, weight, height, activityLevel, goal, workoutsPerWeek, gender]);

  // Сохранение настроек и завершение онбординга
  const handleSave = () => {
    const newSettings = {
      age, weight, height, activityLevel, goal, workoutsPerWeek, gender,
      calories, water,
      ...macros
    };
    updateSettings(newSettings);
    markFirstLaunchDone();
  };

  return (
    <Modal visible={true} transparent animationType="slide">
      <TouchableWithoutFeedback>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>

      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Добро пожаловать!</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={{ fontSize: 18, marginBottom: 16, color: '#94A3B8' }}>Давай зададим твои стартовые настройки</Text>

          {/* Поля как в SettingsModal */}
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
            <Text style={styles.sectionDescription}>{activityLevel}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('goal')}>
            <Text style={styles.sectionTitle}>Цель</Text>
            <Text style={styles.sectionDescription}>{goal}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.section} onPress={() => setActivePicker('workouts')}>
            <Text style={styles.sectionTitle}>Тренировок в неделю</Text>
            <Text style={styles.sectionDescription}>{workoutsPerWeek}</Text>
          </TouchableOpacity>

          {/* Сохранить */}
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Сохранить и начать</Text>
          </TouchableOpacity>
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