import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './Home.styles';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const macros = [
  { key: 'protein', label: 'Белки', color: '#22C55E', current: 60, target: 120 },
  { key: 'fat', label: 'Жиры', color: '#F59E0B', current: 45, target: 80 },
  { key: 'carbs', label: 'Углеводы', color: '#3B82F6', current: 180, target: 250 },
];

const getFormattedDate = () => {
  const date = new Date();
  const day = date.getDate();
  const monthNames = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];
  const month = monthNames[date.getMonth()];
  return `${day} ${month}`;
};

export default function Home() {
  const todayFormatted = getFormattedDate();

  const waterGoal = 2000; // мл
  const waterPerCup = 250; // мл
  const [waterDrank, setWaterDrank] = useState(1200);
  const [weight, setWeight] = useState(80.1); // текущий вес

  const totalCups = Math.ceil(waterGoal / waterPerCup);
  const filledCups = Math.floor(waterDrank / waterPerCup);

  const handleAddWater = () => {
    setWaterDrank(prev => Math.min(prev + waterPerCup, waterGoal));
  };

  const handleRemoveWater = () => {
    setWaterDrank(prev => Math.max(prev - waterPerCup, 0));
  };
  const goalWeight = 75.0; // цель

  const increaseWeight = () => {
    setWeight(prev => +(prev + 0.1).toFixed(1)); // увеличиваем на 0.1 кг
  };

  const decreaseWeight = () => {
    setWeight(prev => +(prev - 0.1).toFixed(1)); // уменьшаем на 0.1 кг
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Профиль */}
        <View style={styles.profile}>
          <Text style={styles.sub}>Сегодня · {todayFormatted}</Text>
          <TouchableOpacity style={styles.tabButton}>
            <Ionicons name="settings" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* Калории */}
        <View style={styles.caloriesCard}>
          <Text style={styles.label}>Калории</Text>
          <Text style={styles.calories}>1450 / 2000 kcal</Text>
        </View>

        {/* БЖУ */}
        <View style={styles.macrosContainer}>
          {macros.map(macro => {
            const percent = Math.min(macro.current / macro.target, 1) * 100;
            return (
              <View key={macro.key} style={styles.macroBlock}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroTitle}>{macro.label}</Text>
                  <Text style={styles.macroNumbers}>{macro.current} / {macro.target} г</Text>
                </View>
                <View style={styles.progressBackground}>
                  <View style={[styles.progressFill, { width: `${percent}%`, backgroundColor: macro.color }]} />
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* Вода */}
      <View style={[styles.profile, { marginBottom: 12, marginTop: 12 }]}>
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
              color={index < filledCups ? '#ffffff' : '#22C55E'}
            />
          </View>
        ))}
      </View>
      <Text>Измерения Тела</Text>
      <View style={styles.weightContainer}>
        <Text style={styles.weightLabel}>Вес</Text>
        <View style={styles.changeWeight}>
          <Text style={styles.currentWeight}>{weight.toFixed(1)}кг</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity style={styles.weightButton} onPress={decreaseWeight}>
              <Ionicons name="remove" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.weightButton} onPress={increaseWeight}>
              <Ionicons name="add" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.weightGoal}>Цель: 75,0 кг</Text>
      </View>

    </SafeAreaView>
  );
}
