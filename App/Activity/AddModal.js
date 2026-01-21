import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  TextInput,
} from 'react-native';
import styles from './AddModal.styles';
import { Ionicons } from '@expo/vector-icons';

const MEAL_TYPES = [
  { type: 'Завтрак', color: '#22C55E' },
  { type: 'Обед', color: '#3B82F6' },
  { type: 'Ужин', color: '#F59E0B' },
  { type: 'Перекус', color: '#EF4444' },
];

export default function AddModal({ visible, onClose, date, onAddEntry }) {
  const [dish, setDish] = useState('');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [carbs, setCarbs] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    if (!selectedMeal) return 'Выберите приём пищи';
    if (!calories || Number(calories) <= 0) return 'Введите количество калорий';
    if (dish.trim().length === 0) return 'Введите название блюда';
    return '';
  };

  const handleAdd = () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      type: selectedMeal.type,
      color: selectedMeal.color,
      dish: dish.trim(),
      calories: Number(calories),
      protein: Number(protein) || 0,
      fat: Number(fat) || 0,
      carbs: Number(carbs) || 0,
      date,
    };

    onAddEntry?.(newEntry);
    setDish('');
    setSelectedMeal(null);
    setCalories('');
    setProtein('');
    setFat('');
    setCarbs('');
    setError('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Добавить приём пищи</Text>
            <Text style={styles.modalDate}>Дата: {date}</Text>

            {/* ❗ Ошибка */}
            {!!error && (
              <View style={[styles.input, { flexDirection: 'row', alignItems: 'center', marginBottom: 12 }]}>
                <Ionicons name="alert-circle-outline" size={32} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {/* Выбор типа еды */}
            <View style={styles.mealOptions}>
              {MEAL_TYPES.map(meal => (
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
                  onPress={() => {
                    setSelectedMeal(meal);
                    setError('');
                  }}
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
            <TextInput
              placeholder="Блюдо"
              placeholderTextColor="#94A3B8"
              value={dish}
              onChangeText={text => {
                setDish(text);
                setError('');
              }}
              keyboardType="default"
              style={styles.input}
            />
            <TextInput
              placeholder="Калории"
              placeholderTextColor="#94A3B8"
              value={calories}
              onChangeText={text => {
                setCalories(text);
                setError('');
              }}
              keyboardType="numeric"
              style={styles.input}
            />

            <TextInput
              placeholder="Белки (г)"
              placeholderTextColor="#94A3B8"
              value={protein}
              onChangeText={setProtein}
              keyboardType="numeric"
              style={styles.input}
            />

            <TextInput
              placeholder="Жиры (г)"
              placeholderTextColor="#94A3B8"
              value={fat}
              onChangeText={setFat}
              keyboardType="numeric"
              style={styles.input}
            />

            <TextInput
              placeholder="Углеводы (г)"
              placeholderTextColor="#94A3B8"
              value={carbs}
              onChangeText={setCarbs}
              keyboardType="numeric"
              style={styles.input}
            />

            {/* Кнопки */}
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                <Text style={styles.buttonText}>Отмена</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text style={styles.buttonTextAdd}>Добавить</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
