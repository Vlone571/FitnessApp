import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './Home.styles';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import SettingsModal from './settingsModal';
import Congratulation from './Congratulation';
import AddModal from '../Activity/AddModal';
import { useFood } from '../../src/FoodContext';

const API_BASE_URL = 'http://192.168.0.103:8000';

export default function Home() {
  const todayFormatted = (() => {
    const date = new Date();
    const day = date.getDate();
    const monthNames = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
    ];
    const month = monthNames[date.getMonth()];
    return `${day} ${month}`;
  })();

  const today = new Date().toISOString().split('T')[0];

  const [isModalVisible, setModalVisible] = useState(false);
  const [createDateModalVisible, setCreateDateModalVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedDateForCreate, setSelectedDateForCreate] = useState(today);
  const [isGenerating, setIsGenerating] = useState(false);
  const [successModal, setSuccessModal] = useState({ visible: false, date: '', count: 0 });
  const [confirmModal, setConfirmModal] = useState({ visible: false, pendingSettings: null });

  const { data, settings, addWater, removeWater, getWater, addEntry } = useFood();

  const waterGoal = (settings && settings.water) || 2400;
  const waterPerCup = 250;
  const waterDrank = getWater(today) || 0;
  const totalCups = Math.ceil(waterGoal / waterPerCup);
  const filledCups = Math.min(totalCups, Math.ceil(waterDrank / waterPerCup));

  const [showDayCompleteModal, setShowDayCompleteModal] = useState(false);
  const [dayAlreadyCompleted, setDayAlreadyCompleted] = useState(false);

  const handleAddWater = () => addWater(today, waterPerCup);
  const handleRemoveWater = () => removeWater(today, waterPerCup);

  const todayEntries = data[today] || [];

  // Считаем только: ручные (completed === undefined) + выполненные сгенерированные (completed === true)
  const countedEntries = todayEntries.filter(e =>
    e.completed === undefined || e.completed === true
  );

  const totalCalories = countedEntries.reduce((sum, item) => sum + (item.calories || 0), 0);
  const totalMacros = countedEntries.reduce(
    (acc, item) => {
      acc.protein += item.protein || 0;
      acc.fat += item.fat || 0;
      acc.carbs += item.carbs || 0;
      return acc;
    },
    { protein: 0, fat: 0, carbs: 0 }
  );

  const macros = [
    { key: 'protein', label: 'Белки', color: '#22C55E', target: (settings && settings.protein) || 138 },
    { key: 'fat', label: 'Жиры', color: '#F59E0B', target: (settings && settings.fat) || 76 },
    { key: 'carbs', label: 'Углеводы', color: '#3B82F6', target: (settings && settings.carbs) || 378 },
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

  const changeDate = (days) => {
    const d = new Date(selectedDateForCreate);
    d.setDate(d.getDate() + days);
    setSelectedDateForCreate(d.toISOString().split('T')[0]);
  };

  const formatDateDisplay = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString();
  };

  // ─── Главная функция: генерация рациона через Gemini ──────────────────────
  const handleCreateSend = async () => {
    // 1. Валидация настроек пользователя
    const s = settings || {};
    const requiredFields = ['gender', 'age', 'weight', 'height', 'goal', 'activityLevel'];
    const missingFields = requiredFields.filter((f) => !s[f]);

    if (missingFields.length > 0) {
      Alert.alert(
        'Заполните профиль',
        'Для генерации рациона необходимо заполнить настройки профиля (пол, возраст, вес, рост, цель, активность).',
        [
          { text: 'Отмена', style: 'cancel' },
          { text: 'Открыть настройки', onPress: () => setModalVisible(true) },
        ]
      );
      return;
    }

    // 2. Проверяем, есть ли уже рацион на выбранную дату
    const existingEntries = data[selectedDateForCreate] || [];
    if (existingEntries.length > 0) {
      setCreateDateModalVisible(false);
      setConfirmModal({ visible: true, pendingSettings: s });
      return;
    }

    sendGenerateRequest(s);
  };

  const sendGenerateRequest = async (s) => {
    setIsGenerating(true);
    setCreateDateModalVisible(false);

    try {
      // 3. Формируем JSON-тело запроса из settings (settingModal.js) + выбранной даты
      const requestBody = {
        gender: s.gender,
        age: Number(s.age),
        weight: Number(s.weight),
        height: Number(s.height),
        goal: s.goal,
        activityLevel: s.activityLevel,

        // КБЖУ — берём из настроек (посчитаны в settingModal),
        // или используем дефолты если пользователь ещё не считал
        calories: Number(s.calories) || 2751,
        protein: Number(s.protein) || 138,
        fat: Number(s.fat) || 76,
        carbs: Number(s.carbs) || 378,

        // Дата из date-picker в модальном окне
        date: selectedDateForCreate,
      };

      // 4. Отправляем POST /generate-diet
      const response = await fetch(`${API_BASE_URL}/generate-diet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail ?? `HTTP ${response.status}`);
      }

      // 5. Получаем массив из 4 приёмов пищи от Gemini
      const generatedMeals = await response.json(); // DietEntry[]

      // 6. Автоматически добавляем каждый приём в FoodContext → Activity calendar
      //    Структура entry полностью совместима с AddModal.js
      generatedMeals.forEach((meal) => {
        const entry = {
          id: `gen_${selectedDateForCreate}_${meal.id}_${Date.now()}`,
          type: meal.type,
          color: meal.color,
          dish: meal.dish,
          calories: Number(meal.calories),
          protein: Number(meal.protein),
          fat: Number(meal.fat),
          carbs: Number(meal.carbs),
          date: selectedDateForCreate,
          completed: false, // сгенерированная запись — не учитывается пока не отмечена
        };
        addEntry(selectedDateForCreate, entry);
      });

      // 7. Показываем успех
      setSuccessModal({ visible: true, date: selectedDateForCreate, count: generatedMeals.length });

    } catch (error) {
      console.error('❌ Ошибка генерации рациона:', error.message);
      Alert.alert(
        'Ошибка',
        `Не удалось сгенерировать рацион: ${error.message}`,
        [{ text: 'OK' }]
      );
      // Если запрос не прошёл — снова открываем модальное окно выбора даты
      setCreateDateModalVisible(true);
    } finally {
      setIsGenerating(false);
    }
  };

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
          {macros.map((macro) => {
            const current = totalMacros[macro.key] || 0;
            const percent = Math.min(current / macro.target, 1) * 100;
            return (
              <View key={macro.key} style={styles.macroBlock}>
                <View style={styles.macroHeader}>
                  <Text style={styles.macroTitle}>{macro.label}</Text>
                  <Text style={styles.macroNumbers}>{current} / {macro.target} г</Text>
                </View>
                <View style={styles.progressBackground}>
                  <View
                    style={[styles.progressFill, { width: `${percent}%`, backgroundColor: macro.color }]}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {/* Вода */}
        <View style={[styles.profile, { marginBottom: 8, marginTop: 8 }]}>
          <View>
            <Text style={styles.sub}>Потребление воды</Text>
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
            <View key={index} style={[styles.cup, index < filledCups && styles.cupFilled]}>
              <MaterialCommunityIcons
                name="cup-outline"
                size={24}
                color={index < filledCups ? 'black' : '#22C55E'}
              />
            </View>
          ))}
        </View>

        {/* Кнопка создания рациона */}
        <View style={styles.nutritionCard}>
          <TouchableOpacity
            style={[styles.nutritionButton, isGenerating && { opacity: 0.6 }]}
            disabled={isGenerating}
            onPress={() => {
              setSelectedDateForCreate(today);
              setCreateDateModalVisible(true);
            }}
          >
            <Text style={styles.nutritionButtonText}>
              {isGenerating ? 'Генерация рациона...' : 'Создать рацион питания'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Модальное окно выбора даты */}
        <Modal visible={createDateModalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainerSmall}>
              <View style={styles.modalHeader}>
                <Text style={styles.sub}>Создать рацион</Text>
                <TouchableOpacity
                  onPress={() => setCreateDateModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color="black" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalHeader}>
                <Text style={styles.macroTitle}>Выберите дату для создания рациона</Text>
              </View>

              {/* Date picker */}
              <View style={styles.dateSelector}>
                <TouchableOpacity onPress={() => changeDate(-1)} style={{ padding: 8 }}>
                  <Ionicons name="chevron-back-outline" size={32} color="#94A3B8" />
                </TouchableOpacity>
                <View style={{ paddingHorizontal: 12 }}>
                  <Text style={{ color: '#E5E7EB', fontSize: 24 }}>
                    {formatDateDisplay(selectedDateForCreate)}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => changeDate(1)} style={{ padding: 8 }}>
                  <Ionicons name="chevron-forward-outline" size={32} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              <View style={{ marginTop: 12 }}>
                <TouchableOpacity
                  onPress={handleCreateSend}
                  style={[styles.nutritionButton, styles.modalCreateButton]}
                >
                  <Text style={styles.nutritionButtonText}>Создать</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* AddModal оставлен для ручного добавления записей */}
        <AddModal
          visible={addModalVisible}
          date={selectedDateForCreate}
          onClose={() => setAddModalVisible(false)}
          onAddEntry={(entry) => addEntry(entry.date, entry)}
        />

        <SettingsModal visible={isModalVisible} onClose={() => setModalVisible(false)} />
        <Congratulation
          visible={showDayCompleteModal}
          onClose={() => setShowDayCompleteModal(false)}
        />

        {/* ===== Кастомный алерт: рацион уже существует ===== */}
        <Modal visible={confirmModal.visible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainerSmall}>

              {/* Иконка */}
              <View style={{ alignItems: 'center', marginBottom: 16 }}>
                <View style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: '#1E293B',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                }}>
                  <Ionicons name="calendar-outline" size={28} color="#F59E0B" />
                </View>
                <Text style={[styles.macroTitle, { fontSize: 18, textAlign: 'center' }]}>
                  Рацион уже существует
                </Text>
              </View>

              {/* Описание */}
              <Text style={styles.microtext}>
                На {formatDateDisplay(selectedDateForCreate)} уже есть{' '}
                <Text style={{ color: '#E5E7EB', fontWeight: '600' }}>
                  {(data[selectedDateForCreate] || []).length} записей.
                </Text>
                {'\nХотите создать новый рацион?'}
              </Text>

              {/* Кнопки */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <TouchableOpacity
                  onPress={() => {
                    setConfirmModal({ visible: false, pendingSettings: null });
                    setCreateDateModalVisible(true);
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 13,
                    borderRadius: 12,
                    backgroundColor: '#1E293B',
                    alignItems: 'center',
                    borderWidth: 1,
                    borderColor: '#334155',
                  }}
                >
                  <Text style={{ color: '#94A3B8', fontWeight: '600', fontSize: 15 }}>Отмена</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    const s = confirmModal.pendingSettings;
                    setConfirmModal({ visible: false, pendingSettings: null });
                    sendGenerateRequest(s);
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 13,
                    borderRadius: 12,
                    backgroundColor: '#22C55E',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ color: '#020617', fontWeight: '700', fontSize: 15 }}>Создать</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </Modal>

        {/* ===== Модальное окно успеха: рацион создан ===== */}
        <Modal visible={successModal.visible} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContainerSmall, { alignItems: 'center', paddingVertical: 32 }]}>

              <Ionicons name="checkmark-circle" size={64} color="#22C55E" />

              <Text style={[styles.macroTitle, { fontSize: 20, marginTop: 16, marginBottom: 8 }]}>
                Рацион создан
              </Text>

              <Text style={{ color: '#94A3B8', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 4 }}>
                Добавлено{' '}
                <Text style={{ color: '#E5E7EB', fontWeight: '600' }}>
                  {successModal.count} приёма пищи
                </Text>
                {' '}на{' '}
                <Text style={{ color: '#E5E7EB', fontWeight: '600' }}>
                  {formatDateDisplay(successModal.date)}
                </Text>
              </Text>
              <Text style={{ color: '#94A3B8', fontSize: 14, textAlign: 'center', lineHeight: 22, marginBottom: 28 }}>
                {'Откройте вкладку Дневник, чтобы посмотреть.'}
              </Text>

              <TouchableOpacity
                onPress={() => setSuccessModal({ visible: false, date: '', count: 0 })}
                style={[styles.nutritionButton, { width: '100%' }]}
              >
                <Text style={styles.nutritionButtonText}>Отлично!</Text>
              </TouchableOpacity>

            </View>
          </View>
        </Modal>

      </View>
    </SafeAreaView>
  );
}