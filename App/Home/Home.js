import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './Home.styles';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SettingsModal from './settingsModal';
import { defaultSettings } from '../../src/userSettings';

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

  const [waterDrank, setWaterDrank] = useState(1200);

  const waterGoal = defaultSettings.water; // мл
  const waterPerCup = 250;
  const totalCups = Math.ceil(waterGoal / waterPerCup);
  const filledCups = Math.min(totalCups, Math.ceil(waterDrank / waterPerCup));

  const handleAddWater = () => setWaterDrank(prev => Math.min(prev + waterPerCup, waterGoal));
  const handleRemoveWater = () => setWaterDrank(prev => Math.max(prev - waterPerCup, 0));

  // БЖУ из defaultSettings
  const macros = [
    { key: 'protein', label: 'Белки', color: '#22C55E', current: 0, target: defaultSettings.protein },
    { key: 'fat', label: 'Жиры', color: '#F59E0B', current: 0, target: defaultSettings.fat },
    { key: 'carbs', label: 'Углеводы', color: '#3B82F6', current: 0, target: defaultSettings.carbs },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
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
            0 / {defaultSettings.calories} kcal
          </Text>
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
        <SettingsModal visible={isModalVisible} onClose={() => setModalVisible(false)} />
      </View>
    </SafeAreaView>
  );
}
