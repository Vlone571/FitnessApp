import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './ResultModal.styles';
const MEAL_TYPES = [
  { type: 'Завтрак', color: '#22C55E' },
  { type: 'Обед', color: '#3B82F6' },
  { type: 'Ужин', color: '#F59E0B' },
  { type: 'Перекус', color: '#EF4444' },
];
export default function ResultModal({ visible, onClose }) {
  const [selectedMeal, setSelectedMeal] = useState(null);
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
                        selectedMeal?.type === meal.type ? '#020617' : '#E5E7EB',
                    },
                  ]}
                >
                  {meal.type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* ===== Food Row ===== */}
          <View style={styles.foodRow}>
            <Text style={styles.foodName}>Куриная грудка</Text>
            <Text style={styles.foodWeight}>150 г</Text>
          </View>

          {/* ===== Macros ===== */}
          <View style={styles.macrosRow}>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>31 г</Text>
              <Text style={styles.macroLabel}>Белки</Text>
            </View>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>3 г</Text>
              <Text style={styles.macroLabel}>Жиры</Text>
            </View>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>0 г</Text>
              <Text style={styles.macroLabel}>Углеводы</Text>
            </View>
          </View>

          {/* ===== Calories ===== */}
          <View style={styles.caloriesCard}>
            <Text style={styles.caloriesLabel}>Калории</Text>
            <Text style={styles.caloriesValue}>165 kcal</Text>
          </View>

          {/* ===== Add Button ===== */}
          <TouchableOpacity style={styles.addButton} onPress={onClose}>
            <Text style={styles.addButtonText}>Добавить в дневник</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}
