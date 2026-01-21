import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './ResultModal.styles';

const MEAL_TYPES = [
  { type: 'Завтрак', color: '#22C55E' },
  { type: 'Обед', color: '#3B82F6' },
  { type: 'Ужин', color: '#F59E0B' },
  { type: 'Перекус', color: '#EF4444' },
];

export default function ResultModal({
  visible,
  onClose,
  result,
  loading,
  onAdd,
}) {
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);

  const changeDate = (days) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const formatDateDisplay = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString();
  };

  const handleAdd = () => {
    if (!result || !selectedMeal) return;

    const entry = {
      id: Date.now().toString(),
      type: selectedMeal.type,
      color: selectedMeal.color,
      calories: result.calories,
      protein: result.protein,
      fat: result.fat,
      carbs: result.carbs,
      weight: result.weight_grams,
      dish: result.dish,
      date: selectedDate,
    };

    onAdd(entry);
    setSelectedMeal(null);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.resultContainer}>

          {/* ===== Header ===== */}
          <View style={styles.header}>
            <Text style={styles.resultTitle}>Результат анализа</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#020617" />
            </TouchableOpacity>
          </View>

          {/* ===== Loading ===== */}
          {loading && (
            <View style={{ paddingVertical: 40 }}>
              <ActivityIndicator size="large" />
              <Text style={[styles.resultTitle, { textAlign: 'center', marginTop: 16 }]}>
                Анализируем фото
              </Text>
            </View>
          )}

          {/* ===== Result ===== */}
          {!loading && result && (
            <>
              {/* Date selector */}
              <View style={styles.dateSelector}>
                <TouchableOpacity onPress={() => changeDate(-1)} style={{ padding: 8 }}>
                  <Ionicons name="chevron-back-outline" size={32} color="#94A3B8" />
                </TouchableOpacity>
                <View style={{ paddingHorizontal: 12 }}>
                  <Text style={{ color: '#E5E7EB', fontSize: 24 }}>{formatDateDisplay(selectedDate)}</Text>
                </View>
                <TouchableOpacity onPress={() => changeDate(1)} style={{ padding: 8 }}>
                  <Ionicons name="chevron-forward-outline" size={32} color="#94A3B8" />
                </TouchableOpacity>
              </View>
              {/* Meal type */}
              <View style={styles.mealOptions}>
                {MEAL_TYPES.map((meal) => (
                  <TouchableOpacity
                    key={meal.type}
                    style={[
                      styles.mealButton,
                      {
                        backgroundColor:
                          selectedMeal?.type === meal.type
                            ? meal.color
                            : '#1E293B',
                      },
                    ]}
                    onPress={() => setSelectedMeal(meal)}
                  >
                    <Text
                      style={[
                        styles.mealButtonText,
                        {
                          color:
                            selectedMeal?.type === meal.type
                              ? '#020617'
                              : '#E5E7EB',
                        },
                      ]}
                    >
                      {meal.type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Dish */}
              <View style={styles.foodRow}>
                <Text style={styles.foodName}>{result.dish}</Text>
                <Text style={styles.foodWeight}>{result.weight_grams} г</Text>
              </View>

              {/* Macros */}
              <View style={styles.macrosRow}>
                <View style={styles.macroCard}>
                  <Text style={styles.macroValue}>{result.protein} г</Text>
                  <Text style={styles.macroLabel}>Белки</Text>
                </View>
                <View style={styles.macroCard}>
                  <Text style={styles.macroValue}>{result.fat} г</Text>
                  <Text style={styles.macroLabel}>Жиры</Text>
                </View>
                <View style={styles.macroCard}>
                  <Text style={styles.macroValue}>{result.carbs} г</Text>
                  <Text style={styles.macroLabel}>Углеводы</Text>
                </View>
              </View>

              {/* Calories */}
              <View style={styles.caloriesCard}>
                <Text style={styles.caloriesLabel}>Калории</Text>
                <Text style={styles.caloriesValue}>
                  {result.calories} kcal
                </Text>
              </View>

              {/* Add button */}
              <TouchableOpacity
                style={[
                  styles.addButton,
                  !selectedMeal && { opacity: 0.5 },
                ]}
                disabled={!selectedMeal}
                onPress={handleAdd}
              >
                <Text style={styles.addButtonText}>
                  Добавить в дневник
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* ===== Empty ===== */}
          {!loading && !result && (
            <Text style={[styles.resultTitle, { textAlign: 'center', fontSize: 16 }]}>
              Нет данных для отображения
            </Text>
          )}

        </View>
      </View>
    </Modal>
  );
}
