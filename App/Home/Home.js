import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './Home.styles';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SettingsModal from './settingsModal';
import Congratulation from './Congratulation';
import { useFood } from '../../src/FoodContext';

export default function Home() {
  const todayFormatted = (() => {
    const date = new Date();
    const day = date.getDate();
    const monthNames = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    const month = monthNames[date.getMonth()];
    return `${day} ${month}`;
  })();

  const [isModalVisible, setModalVisible] = useState(false);

  const { data, settings, addWater, removeWater, getWater } = useFood();
  const waterGoal = (settings && settings.water) || 2400; // мл
  const waterPerCup = 250;
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  const waterDrank = getWater(today) || 0;
  const totalCups = Math.ceil(waterGoal / waterPerCup);
  const filledCups = Math.min(totalCups, Math.ceil(waterDrank / waterPerCup));
  const [showDayCompleteModal, setShowDayCompleteModal] = useState(false);
  const [dayAlreadyCompleted, setDayAlreadyCompleted] = useState(false);


  const handleAddWater = () => addWater(today, waterPerCup);
  const handleRemoveWater = () => removeWater(today, waterPerCup);
  // получаем все данные
  const todayEntries = data[today] || []; // записи за сегодня

  // Считаем калории и макросы
  const totalCalories = todayEntries.reduce((sum, item) => sum + (item.calories || 0), 0);
  const totalMacros = todayEntries.reduce(
    (acc, item) => {
      acc.protein += item.protein || 0;
      acc.fat += item.fat || 0;
      acc.carbs += item.carbs || 0;
      return acc;
    },
    { protein: 0, fat: 0, carbs: 0 }
  );

  // БЖУ из настроек
  const macros = [
    { key: 'protein', label: 'Белки', color: '#22C55E', current: 0, target: (settings && settings.protein) || 138 },
    { key: 'fat', label: 'Жиры', color: '#F59E0B', current: 0, target: (settings && settings.fat) || 76 },
    { key: 'carbs', label: 'Углеводы', color: '#3B82F6', current: 0, target: (settings && settings.carbs) || 378 },
  ];
  const caloriesTarget = (settings && settings.calories) || 2751;

  const caloriesDone = totalCalories >= caloriesTarget;

  const macrosDone =
    totalMacros.protein >= ((settings && settings.protein) || 138) &&
    totalMacros.fat >= ((settings && settings.fat) || 76) &&
    totalMacros.carbs >= ((settings && settings.carbs) || 378);

  const waterDone = waterDrank >= waterGoal;

  const dayClosed = caloriesDone && macrosDone && waterDone;

  useEffect(() => {
    if (dayClosed && !dayAlreadyCompleted) {
      setShowDayCompleteModal(true);
      setDayAlreadyCompleted(true);
    }
  }, [dayClosed]);
  return (
    <SafeAreaView style={styles.safeArea}>
      <View>
        {/* Профиль */}
        <View style={styles.profile}>
          <Text style={styles.sub}>Сегодня · {todayFormatted}</Text>
          <TouchableOpacity style={styles.tabButton} onPress={() => setModalVisible(true)}>
            <Ionicons name="settings" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* Калории */}
        <View style={styles.caloriesCard}>
          <Text style={styles.label}>Калории</Text>
          <Text style={styles.calories}>
            {totalCalories} / {(settings && settings.calories) || 2751} kcal
          </Text>
        </View>

        {/* БЖУ */}
        <View style={styles.macrosContainer}>
          {macros.map(macro => {
            const current = totalMacros[macro.key] || 0;
            const percent = Math.min(current / macro.target, 1) * 100;
            return (
              <View key={macro.key} style={styles.macroBlock}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroTitle}>{macro.label}</Text>
                  <Text style={styles.macroNumbers}>{current} / {macro.target} г</Text>
                </View>
                <View style={styles.progressBackground}>
                  <View style={[styles.progressFill, { width: `${percent}%`, backgroundColor: macro.color }]} />
                </View>
              </View>
            );
          })}
        </View>


        {/* Вода */}
        <View style={[styles.profile, { marginBottom: 8, marginTop: 8 }]}>
          <View>
            <Text style={styles.sub}>Потребление воды </Text>
            <Text style={styles.waterText}>{waterDrank} / {waterGoal} мл</Text>
          </View>
          <View style={styles.waterWrapper}>
            <TouchableOpacity style={styles.tabButton} onPress={handleRemoveWater}>
              <Ionicons name="remove" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.tabButton} onPress={handleAddWater}>
              <Ionicons name="add" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Стаканы */}
        <View style={styles.waterContainer}>
          {Array.from({ length: totalCups }).map((_, index) => (
            <View
              key={index}
              style={[styles.cup, index < filledCups && styles.cupFilled]}
            >
              <MaterialCommunityIcons
                name="cup-outline"
                size={24}
                color={index < filledCups ? 'black' : '#22C55E'}
              />
            </View>
          ))}
        </View>
        {/* Рацион питания */}
        <View style={styles.nutritionCard}>
          <TouchableOpacity
            style={styles.nutritionButton}
            onPress={() => console.log('Создать рацион питания')}
          >
            <Text style={styles.nutritionButtonText}>Создать рацион питания</Text>
          </TouchableOpacity>
        </View>
        <SettingsModal visible={isModalVisible} onClose={() => setModalVisible(false)} />
        <Congratulation visible={showDayCompleteModal} onClose={() => setShowDayCompleteModal(false)} />

      </View>
    </SafeAreaView>
  );
}
